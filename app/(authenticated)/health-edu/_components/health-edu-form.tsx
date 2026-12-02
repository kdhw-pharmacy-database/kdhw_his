'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Combobox } from '@/components/ui/combobox';
import { toast } from 'sonner';
import { getLocalstoreValue } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';
import useSWR from 'swr';

export const TOPICS = [
  'Sexual and Reproductive Health and Rights (SRHR)',
  'Antenatal Care (ANC)',
  'Delivery Care',
  'Postnatal Care (PNC)',
  'Newborn Care',
  'Personal Hygiene',
  'Communicable Diseases',
  'Non-Communicable Diseases',
  'Environmental Sanitation',
  'Mental Health',
  'Others (Please specify)',
];

export interface Attendee {
  name: string;
  age: string;
  sex: 'M' | 'F' | '';
  occupation: string;
  disability: string;
  idp: string;
}

export const emptyAttendee = (): Attendee => ({
  name: '',
  age: '',
  sex: '',
  occupation: '',
  disability: '',
  idp: '',
});

const INITIAL_ROWS = 30;

export function YesNoSelect({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="w-full h-7 rounded px-1 text-center text-sm
        bg-background text-foreground border border-input
        focus:outline-none focus:ring-1 focus:ring-ring
        disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <option value=""></option>
      <option value="Yes">Yes</option>
      <option value="No">No</option>
    </select>
  );
}

export interface HealthEduFormData {
  clinicName: string;
  sessionDate: string;
  orgName: string;
  recordNo: string;
  village: string;
  selectedTopics: string[];
  topicOther: string;
  attendees: Attendee[];
  notes: string;
  reporterName: string;
  // manual summary counts (used when register is hidden)
  manualMaleUnder15?: number;
  manualFemaleUnder15?: number;
  manualMaleOver15?: number;
  manualFemaleOver15?: number;
  customVillageName?: string;
}

interface Props {
  initialData?: HealthEduFormData;
  sessionId?: number;
  isEdit?: boolean;
}

export default function HealthEduForm({
  initialData,
  sessionId,
  isEdit = false,
}: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Header
  const [clinicName, setClinicName] = useState(initialData?.clinicName ?? '');
  const [sessionDate, setSessionDate] = useState(
    initialData?.sessionDate ?? format(new Date(), 'yyyy-MM-dd')
  );
  const [orgName, setOrgName] = useState(initialData?.orgName ?? '');
  const [recordNo, setRecordNo] = useState(initialData?.recordNo ?? '');
  const [village, setVillage] = useState(initialData?.village ?? '');
  const [customVillageName, setCustomVillageName] = useState(
    initialData?.customVillageName ?? ''
  );

  // Clinic list, then only the villages linked to the selected clinic
  const fetcher = (url: string) => fetch(url).then((r) => r.json());
  const { data: clinicsData, isLoading: clinicsLoading } = useSWR(
    '/api/clinics',
    fetcher
  );
  const selectedClinicCode = useMemo(() => {
    const match = clinicsData?.find(
      (c: { label?: string; value?: string }) =>
        c.label === clinicName || c.value === clinicName
    );
    return match?.value ?? '';
  }, [clinicsData, clinicName]);
  const { data: villagesData, isLoading: villagesLoading } = useSWR(
    selectedClinicCode ? `/api/villages?clnCode=${selectedClinicCode}` : null,
    fetcher
  );

  // Topics
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    initialData?.selectedTopics ?? []
  );
  const [topicOther, setTopicOther] = useState(initialData?.topicOther ?? '');

  // Attendance register visibility toggle
  const [showRegister, setShowRegister] = useState(false);

  // Attendees rows (only used when register is shown)
  const [attendees, setAttendees] = useState<Attendee[]>(() => {
    const base = initialData?.attendees ?? [];
    if (base.length >= INITIAL_ROWS) return base;
    return [
      ...base,
      ...Array.from({ length: INITIAL_ROWS - base.length }, emptyAttendee),
    ];
  });

  // Manual summary counts (used when register is hidden)
  const [manualMaleUnder15, setManualMaleUnder15] = useState(
    initialData?.manualMaleUnder15 ?? 0
  );
  const [manualFemaleUnder15, setManualFemaleUnder15] = useState(
    initialData?.manualFemaleUnder15 ?? 0
  );
  const [manualMaleOver15, setManualMaleOver15] = useState(
    initialData?.manualMaleOver15 ?? 0
  );
  const [manualFemaleOver15, setManualFemaleOver15] = useState(
    initialData?.manualFemaleOver15 ?? 0
  );

  // Notes & reporter
  const [notes, setNotes] = useState(initialData?.notes ?? '');
  const [reporterName, setReporterName] = useState(
    initialData?.reporterName ?? ''
  );

  useEffect(() => {
    document.title = isEdit
      ? 'Edit RH Awareness Session'
      : 'New RH Awareness Session';
  }, [isEdit]);

  // Sync manual counts when initialData is loaded (edit mode)
  useEffect(() => {
    if (initialData) {
      setManualMaleUnder15(initialData.manualMaleUnder15 ?? 0);
      setManualFemaleUnder15(initialData.manualFemaleUnder15 ?? 0);
      setManualMaleOver15(initialData.manualMaleOver15 ?? 0);
      setManualFemaleOver15(initialData.manualFemaleOver15 ?? 0);
    }
  }, [initialData]);

  // Auto-counts from register rows
  const autoStats = useMemo(() => {
    let mU = 0,
      fU = 0,
      mO = 0,
      fO = 0;
    attendees.forEach((a) => {
      if (!a.name.trim()) return;
      const age = Number(a.age);
      const under15 = !isNaN(age) && a.age !== '' && age < 15;
      if (a.sex === 'M') under15 ? mU++ : mO++;
      if (a.sex === 'F') under15 ? fU++ : fO++;
    });
    return {
      mU,
      fU,
      mO,
      fO,
      maleCount: mU + mO,
      femaleCount: fU + fO,
      total: mU + mO + fU + fO,
    };
  }, [attendees]);

  // Which counts to use for display & save
  const maleUnder15 = showRegister ? autoStats.mU : manualMaleUnder15;
  const femaleUnder15 = showRegister ? autoStats.fU : manualFemaleUnder15;
  const maleOver15 = showRegister ? autoStats.mO : manualMaleOver15;
  const femaleOver15 = showRegister ? autoStats.fO : manualFemaleOver15;
  const totalMale = maleUnder15 + maleOver15;
  const totalFemale = femaleUnder15 + femaleOver15;
  const grandTotal = totalMale + totalFemale;

  const toggleTopic = (topic: string) =>
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );

  const updateAttendee = (i: number, field: keyof Attendee, value: string) =>
    setAttendees((prev) => {
      const u = [...prev];
      u[i] = { ...u[i], [field]: value };
      return u;
    });

  const addRows = (n: number) =>
    setAttendees((prev) => [
      ...prev,
      ...Array.from({ length: n }, emptyAttendee),
    ]);

  const removeLastRows = () =>
    setAttendees((prev) => {
      let end = prev.length;
      while (end > INITIAL_ROWS && !prev[end - 1].name.trim()) end--;
      return prev.slice(0, Math.max(INITIAL_ROWS, end));
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicName || !sessionDate) {
      toast('Error', { description: 'Clinic name and date are required' });
      return;
    }
    setIsSubmitting(true);
    try {
      const filledAttendees = showRegister
        ? attendees.filter((a) => a.name.trim() !== '')
        : [];
      const payload = {
        clinicName,
        sessionDate,
        orgName,
        recordNo,
        township: village,
        sessionTopic: selectedTopics,
        topicOther,
        customVillageName:
          village === 'OTH-001-VIL-001' ? customVillageName : '',
        maleUnder15: maleUnder15,
        femaleUnder15: femaleUnder15,
        maleOver15: maleOver15,
        femaleOver15: femaleOver15,
        totalMale,
        totalFemale,
        grandTotal,
        attendees: filledAttendees,
        notes,
        reporterName,
        projectId: getLocalstoreValue('project') || '',
      };
      const url = isEdit ? `/api/health-edu/${sessionId}` : '/api/health-edu';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast('Success', {
        description: isEdit ? 'Session updated' : 'Session saved',
      });
      router.push('/health-edu');
    } catch {
      toast('Error', { description: 'Failed to save session' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Clinic Name / ဆေးခန်းအမည်</Label>
              <Combobox
                options={
                  clinicsData?.map((c: any) => ({
                    value: c.label,
                    label: c.label,
                  })) ?? []
                }
                value={clinicName}
                onValueChange={(val) => {
                  setClinicName(val);
                  setVillage('');
                  setCustomVillageName('');
                }}
                placeholder={clinicsLoading ? 'Loading...' : 'Select clinic'}
                searchPlaceholder="Search clinic..."
                emptyText="No clinic found."
                disabled={clinicsLoading}
              />
            </div>
            <div>
              <Label>Date / ရက်စွဲ</Label>
              <Input
                type="date"
                max={new Date().toISOString().split('T')[0]}
                value={sessionDate}
                onChange={(e) => setSessionDate(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Organization / အဖွဲ့အစည်းအမည်</Label>
              <Input
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Organization"
              />
            </div>
            <div>
              <Label>ကျန်းမာရေးပညာပေးသူအမည်</Label>
              <Input
                value={recordNo}
                onChange={(e) => setRecordNo(e.target.value)}
                placeholder="ကျန်းမာရေးပညာပေးသူအမည်"
              />
            </div>
            <div>
              <Label>Village / ကျေးရွာ</Label>
              <Combobox
                options={[
                  { value: 'OTH-001-VIL-001', label: 'Other Village' },
                  ...(villagesData || []).map((v: { value: string; label: string }) => ({
                    value: v.value,
                    label: v.label,
                  })),
                ]}
                value={village}
                onValueChange={(val) => {
                  setVillage(val);
                  if (val !== 'OTH-001-VIL-001') setCustomVillageName('');
                }}
                placeholder={
                  villagesLoading
                    ? 'Loading villages...'
                    : !clinicName
                      ? 'Select clinic first'
                      : 'Select village'
                }
                searchPlaceholder="Search village..."
                emptyText="No village found."
                disabled={!clinicName || villagesLoading}
              />
              {village === 'OTH-001-VIL-001' && (
                <Input
                  className="mt-2"
                  placeholder="Enter custom village name..."
                  value={customVillageName}
                  onChange={(e) => setCustomVillageName(e.target.value)}
                />
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Register — hidden by default */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CardTitle className="text-base">
                Attendance Register / တက်ရောက်သူစာရင်း
              </CardTitle>
              <div className="flex items-center gap-2">
                <Switch
                  id="show-register"
                  checked={showRegister}
                  onCheckedChange={setShowRegister}
                />
                <Label
                  htmlFor="show-register"
                  className="text-sm font-normal cursor-pointer text-muted-foreground"
                >
                  {showRegister ? 'Hide' : 'Show'}
                </Label>
              </div>
            </div>
            {/* Live counts always visible */}
            <div className="flex gap-6 text-sm font-medium">
              <span>
                ကျား <span className="font-bold text-primary">{totalMale}</span>
              </span>
              <span>
                မ <span className="font-bold text-primary">{totalFemale}</span>
              </span>
              <span>
                စုစုပေါင်း{' '}
                <span className="font-bold text-primary">{grandTotal}</span>
              </span>
            </div>
          </div>
        </CardHeader>

        {showRegister && (
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-muted">
                    <th className="border px-2 py-1 text-center w-10">
                      နံပါတ်
                    </th>
                    <th className="border px-2 py-1 text-left min-w-[160px]">
                      အမည်
                    </th>
                    <th className="border px-2 py-1 text-center w-16">အသက်</th>
                    <th className="border px-2 py-1 text-center w-12">ကျား</th>
                    <th className="border px-2 py-1 text-center w-12">မ</th>
                    <th className="border px-2 py-1 text-left min-w-[120px]">
                      အလုပ်အကိုင်
                    </th>
                    <th className="border px-2 py-1 text-center min-w-[100px]">
                      မသန်စွမ်း
                      <br />
                      (Yes/No)
                    </th>
                    <th className="border px-2 py-1 text-center min-w-[80px]">
                      IDP
                      <br />
                      (Yes/No)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {attendees.map((a, i) => (
                    <tr key={i} className="hover:bg-muted/30">
                      <td className="border px-2 py-0.5 text-center text-muted-foreground text-xs">
                        {i + 1}
                      </td>
                      <td className="border px-1 py-0.5">
                        <Input
                          value={a.name}
                          onChange={(e) =>
                            updateAttendee(i, 'name', e.target.value)
                          }
                          className="h-7 border-0 focus-visible:ring-0 px-1"
                        />
                      </td>
                      <td className="border px-1 py-0.5">
                        <Input
                          value={a.age}
                          onChange={(e) =>
                            updateAttendee(i, 'age', e.target.value)
                          }
                          className="h-7 border-0 focus-visible:ring-0 px-1 text-center"
                          type="number"
                          min={0}
                        />
                      </td>
                      <td className="border px-1 py-0.5 text-center">
                        <input
                          type="radio"
                          name={`sex-${i}`}
                          checked={a.sex === 'M'}
                          onChange={() => updateAttendee(i, 'sex', 'M')}
                          className="w-4 h-4 cursor-pointer accent-primary"
                        />
                      </td>
                      <td className="border px-1 py-0.5 text-center">
                        <input
                          type="radio"
                          name={`sex-${i}`}
                          checked={a.sex === 'F'}
                          onChange={() => updateAttendee(i, 'sex', 'F')}
                          className="w-4 h-4 cursor-pointer accent-primary"
                        />
                      </td>
                      <td className="border px-1 py-0.5">
                        <Input
                          value={a.occupation}
                          onChange={(e) =>
                            updateAttendee(i, 'occupation', e.target.value)
                          }
                          className="h-7 border-0 focus-visible:ring-0 px-1"
                        />
                      </td>
                      <td className="border px-1 py-0.5">
                        <YesNoSelect
                          value={a.disability}
                          onChange={(v) => updateAttendee(i, 'disability', v)}
                        />
                      </td>
                      <td className="border px-1 py-0.5">
                        <YesNoSelect
                          value={a.idp}
                          onChange={(v) => updateAttendee(i, 'idp', v)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-3 p-3 border-t">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addRows(10)}
              >
                <Plus className="h-4 w-4 mr-1" /> Add 10 Rows
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addRows(1)}
              >
                <Plus className="h-4 w-4 mr-1" /> Add 1 Row
              </Button>
              {attendees.length > INITIAL_ROWS && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={removeLastRows}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-1" /> Remove Empty Rows
                </Button>
              )}
              <span className="text-xs text-muted-foreground ml-auto">
                Total rows: {attendees.length}
              </span>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Session Detail */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base text-center">
            ကျန်းမာရေးပညာပေးဆွေးနွေးမြင်ပုံစံ
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Topics */}
          <div className="border rounded-md p-4">
            <p className="font-medium mb-3 text-sm">
              ကျန်းမာရေးပညာပေးသည့်အကြောင်းအရာ
            </p>
            <div className="space-y-2">
              {TOPICS.map((topic) => (
                <div key={topic} className="flex items-center gap-2">
                  <Checkbox
                    id={`topic-${topic}`}
                    checked={selectedTopics.includes(topic)}
                    onCheckedChange={() => toggleTopic(topic)}
                  />
                  <Label
                    htmlFor={`topic-${topic}`}
                    className="font-normal cursor-pointer"
                  >
                    {topic}
                  </Label>
                </div>
              ))}
            </div>
            {selectedTopics.includes('Others (Please specify)') && (
              <Input
                className="mt-3"
                placeholder="Please specify..."
                value={topicOther}
                onChange={(e) => setTopicOther(e.target.value)}
              />
            )}
          </div>

          {/* Attendance Summary */}
          <div className="border rounded-md overflow-hidden">
            <div className="bg-muted px-4 py-2 text-sm font-medium text-center">
              ကျန်းမာရေးပညာပေးဆွေးနွေးသို့တက်ရောက်လူဦးရေအရေအတွက်
            </div>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-muted/50">
                  <th className="border px-3 py-2 text-left">အသက်</th>
                  <th className="border px-3 py-2 text-center">ကျား</th>
                  <th className="border px-3 py-2 text-center">မ</th>
                  <th className="border px-3 py-2 text-center">စုစုပေါင်း</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-3 py-2 text-sm">
                    အသက် ၁၅ နှစ်အောက်
                  </td>
                  {showRegister ? (
                    <>
                      <td className="border px-3 py-2 text-center font-medium">
                        {maleUnder15}
                      </td>
                      <td className="border px-3 py-2 text-center font-medium">
                        {femaleUnder15}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="border px-1 py-1">
                        <Input
                          type="number"
                          min={0}
                          value={manualMaleUnder15}
                          onChange={(e) =>
                            setManualMaleUnder15(
                              Math.max(0, Number(e.target.value))
                            )
                          }
                          className="h-7 text-center border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border px-1 py-1">
                        <Input
                          type="number"
                          min={0}
                          value={manualFemaleUnder15}
                          onChange={(e) =>
                            setManualFemaleUnder15(
                              Math.max(0, Number(e.target.value))
                            )
                          }
                          className="h-7 text-center border-0 focus-visible:ring-0"
                        />
                      </td>
                    </>
                  )}
                  <td className="border px-3 py-2 text-center font-medium">
                    {maleUnder15 + femaleUnder15}
                  </td>
                </tr>
                <tr>
                  <td className="border px-3 py-2 text-sm">၁၅ နှစ်နှင့်အထက်</td>
                  {showRegister ? (
                    <>
                      <td className="border px-3 py-2 text-center font-medium">
                        {maleOver15}
                      </td>
                      <td className="border px-3 py-2 text-center font-medium">
                        {femaleOver15}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="border px-1 py-1">
                        <Input
                          type="number"
                          min={0}
                          value={manualMaleOver15}
                          onChange={(e) =>
                            setManualMaleOver15(
                              Math.max(0, Number(e.target.value))
                            )
                          }
                          className="h-7 text-center border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border px-1 py-1">
                        <Input
                          type="number"
                          min={0}
                          value={manualFemaleOver15}
                          onChange={(e) =>
                            setManualFemaleOver15(
                              Math.max(0, Number(e.target.value))
                            )
                          }
                          className="h-7 text-center border-0 focus-visible:ring-0"
                        />
                      </td>
                    </>
                  )}
                  <td className="border px-3 py-2 text-center font-medium">
                    {maleOver15 + femaleOver15}
                  </td>
                </tr>
                <tr className="bg-muted/30 font-semibold">
                  <td className="border px-3 py-2">စုစုပေါင်း</td>
                  <td className="border px-3 py-2 text-center text-primary">
                    {totalMale}
                  </td>
                  <td className="border px-3 py-2 text-center text-primary">
                    {totalFemale}
                  </td>
                  <td className="border px-3 py-2 text-center text-primary">
                    {grandTotal}
                  </td>
                </tr>
              </tbody>
            </table>
            {!showRegister && (
              <p className="text-xs text-muted-foreground px-3 py-1.5">
                * Enter counts manually. Enable Attendance Register above to
                auto-calculate.
              </p>
            )}
            {showRegister && (
              <p className="text-xs text-muted-foreground px-3 py-1.5">
                * Auto-calculated from attendance register above.
              </p>
            )}
          </div>

          <div>
            <Label>မှတ်ချက် / Notes</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="မှတ်ချက်..."
              className="mt-1"
            />
          </div>
          <div>
            <Label>ကြီးကြပ်စစ်ဆေးသူအမည် / Reporter Name</Label>
            <Input
              value={reporterName}
              onChange={(e) => setReporterName(e.target.value)}
              placeholder="Reporter name"
              className="mt-1 max-w-sm"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-center pb-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/health-edu')}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Saving...'
            : isEdit
              ? 'Update Session'
              : 'Save Session'}
        </Button>
      </div>
    </form>
  );
}
