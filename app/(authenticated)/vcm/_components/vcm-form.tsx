'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Combobox } from '@/components/ui/combobox';
import { toast } from 'sonner';
import { getLocalstoreValue } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export interface Attendee {
  name: string;
  workPerformed: string;
  age: string;
  gender: 'M' | 'F' | '';
}

export const emptyAttendee = (): Attendee => ({
  name: '',
  workPerformed: '',
  age: '',
  gender: '',
});

const INITIAL_ROWS = 15;

export interface VcmFormData {
  village: string;
  clinicName: string;
  township: string;
  meetingDate: string;
  orgName: string;
  place: string;
  attendees: Attendee[];
  discussion: string;
  decision: string;
  futureWork: string;
  publicConsultation: string;
}

interface Props {
  initialData?: VcmFormData;
  recordId?: number;
  isEdit?: boolean;
}

export default function VcmForm({
  initialData,
  recordId,
  isEdit = false,
}: Props) {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Header fields
  const [village, setVillage] = useState(initialData?.village ?? '');
  const [clinicName, setClinicName] = useState(initialData?.clinicName ?? '');
  const [township, setTownship] = useState(initialData?.township ?? '');
  const [meetingDate, setMeetingDate] = useState(
    initialData?.meetingDate ?? format(new Date(), 'yyyy-MM-dd')
  );
  const [orgName, setOrgName] = useState(initialData?.orgName ?? '');
  const [place, setPlace] = useState(initialData?.place ?? '');

  // Meeting content
  const [discussion, setDiscussion] = useState(initialData?.discussion ?? '');
  const [decision, setDecision] = useState(initialData?.decision ?? '');
  const [futureWork, setFutureWork] = useState(initialData?.futureWork ?? '');
  const [publicConsultation, setPublicConsultation] = useState(
    initialData?.publicConsultation ?? ''
  );

  // Dropdown data
  const { data: villagesData, isLoading: villagesLoading } = useSWR(
    '/api/villages/lightweight',
    fetcher
  );
  const { data: clinicsData, isLoading: clinicsLoading } = useSWR(
    '/api/clinics',
    fetcher
  );
  const { data: orgsData, isLoading: orgsLoading } = useSWR(
    '/api/orgs',
    fetcher
  );
  const { data: townshipsData, isLoading: townshipsLoading } = useSWR(
    '/api/townships',
    fetcher
  );

  // Memoize options
  const clinicOptions = useMemo(
    () =>
      clinicsData?.map((c: any) => ({ value: c.label, label: c.label })) ?? [],
    [clinicsData]
  );
  const villageOptions = useMemo(
    () =>
      villagesData?.map((v: any) => ({
        value: v.villageCode,
        label: v.villageName,
      })) ?? [],
    [villagesData]
  );
  const orgOptions = useMemo(
    () =>
      orgsData?.map((o: any) => ({
        value: o.label || o.orgShortName,
        label: o.label || o.orgShortName,
      })) ?? [],
    [orgsData]
  );
  const townshipOptions = useMemo(
    () =>
      townshipsData?.map((t: any) => ({
        value: t.value || t.tspId,
        label: t.label || t.tspName,
      })) ?? [],
    [townshipsData]
  );

  // Attendees
  const [attendees, setAttendees] = useState<Attendee[]>(() => {
    const base = initialData?.attendees ?? [];
    if (base.length >= INITIAL_ROWS) return base;
    return [
      ...base,
      ...Array.from({ length: INITIAL_ROWS - base.length }, emptyAttendee),
    ];
  });

  useEffect(() => {
    document.title = isEdit ? 'Edit Meeting Minutes' : 'New Meeting Minutes';
  }, [isEdit]);

  // Auto-counts
  const stats = useMemo(() => {
    let m = 0,
      f = 0;
    attendees.forEach((a) => {
      if (!a.name.trim()) return;
      if (a.gender === 'M') m++;
      if (a.gender === 'F') f++;
    });
    return { maleCount: m, femaleCount: f, totalCount: m + f };
  }, [attendees]);

  const updateAttendee = useCallback(
    (i: number, field: keyof Attendee, value: string) =>
      setAttendees((prev) => {
        if (prev[i][field] === value) return prev;
        const u = [...prev];
        u[i] = { ...u[i], [field]: value };
        return u;
      }),
    []
  );

  const addRows = useCallback(
    (n: number) =>
      setAttendees((prev) => [
        ...prev,
        ...Array.from({ length: n }, emptyAttendee),
      ]),
    []
  );

  const removeLastRows = useCallback(
    () =>
      setAttendees((prev) => {
        let end = prev.length;
        while (end > INITIAL_ROWS && !prev[end - 1].name.trim()) end--;
        return prev.slice(0, Math.max(INITIAL_ROWS, end));
      }),
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicName || !meetingDate) {
      toast('Error', { description: 'Clinic name and date are required' });
      return;
    }
    setIsSubmitting(true);
    try {
      const filledAttendees = attendees.filter((a) => a.name.trim() !== '');
      const payload = {
        village,
        clinicName,
        township,
        meetingDate,
        orgName,
        place,
        maleCount: stats.maleCount,
        femaleCount: stats.femaleCount,
        totalCount: stats.totalCount,
        attendees: filledAttendees,
        discussion,
        decision,
        futureWork,
        publicConsultation,
        projectId: getLocalstoreValue('project') || '',
      };
      const url = isEdit ? `/api/vcm/${recordId}` : '/api/vcm';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast('Success', {
        description: isEdit ? 'Minutes updated' : 'Minutes saved',
      });
      router.push('/vcm');
    } catch {
      toast('Error', { description: 'Failed to save' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <Label>Village / ကျေးရွာ</Label>
              <Combobox
                options={villageOptions}
                value={village}
                onValueChange={setVillage}
                placeholder={villagesLoading ? 'Loading...' : 'Select village'}
                searchPlaceholder="Search village..."
                emptyText="No village found."
                disabled={villagesLoading}
              />
            </div>
            <div>
              <Label>Clinic / ဆေးခန်း</Label>
              <Combobox
                options={clinicOptions}
                value={clinicName}
                onValueChange={setClinicName}
                placeholder={clinicsLoading ? 'Loading...' : 'Select clinic'}
                searchPlaceholder="Search clinic..."
                emptyText="No clinic found."
                disabled={clinicsLoading}
              />
            </div>
            <div>
              <Label>Township / မြို့နယ်</Label>
              <Combobox
                options={townshipOptions}
                value={township}
                onValueChange={setTownship}
                placeholder={
                  townshipsLoading ? 'Loading...' : 'Select township'
                }
                searchPlaceholder="Search township..."
                emptyText="No township found."
                disabled={townshipsLoading}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Date / ရက်စွဲ</Label>
              <Input
                type="date"
                max={new Date().toISOString().split('T')[0]}
                value={meetingDate}
                onChange={(e) => setMeetingDate(e.target.value)}
                required
              />
            </div>
            <div>
              <Label>Organization / အဖွဲ့အစည်း</Label>
              <Combobox
                options={orgOptions}
                value={orgName}
                onValueChange={setOrgName}
                placeholder={orgsLoading ? 'Loading...' : 'Select organization'}
                searchPlaceholder="Search org..."
                emptyText="No org found."
                disabled={orgsLoading}
              />
            </div>
            <div>
              <Label>Place / နေရာ</Label>
              <Input
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="Place"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">
              Attendance / တက်ရောက်သူစာရင်း
            </CardTitle>
            <div className="flex gap-6 text-sm font-medium">
              <span>
                ကျား{' '}
                <span className="font-bold text-primary">
                  {stats.maleCount}
                </span>
              </span>
              <span>
                မ{' '}
                <span className="font-bold text-primary">
                  {stats.femaleCount}
                </span>
              </span>
              <span>
                စုစုပေါင်း{' '}
                <span className="font-bold text-primary">
                  {stats.totalCount}
                </span>
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="border px-2 py-1 text-center w-10">No.</th>
                  <th className="border px-2 py-1 text-left min-w-[180px]">
                    Name / အမည်
                  </th>
                  <th className="border px-2 py-1 text-left min-w-[160px]">
                    Work Performed
                  </th>
                  <th className="border px-2 py-1 text-center w-16">Age</th>
                  <th className="border px-2 py-1 text-center w-12">M</th>
                  <th className="border px-2 py-1 text-center w-12">F</th>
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
                        value={a.workPerformed}
                        onChange={(e) =>
                          updateAttendee(i, 'workPerformed', e.target.value)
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
                      />
                    </td>
                    <td className="border px-1 py-0.5 text-center">
                      <input
                        type="radio"
                        name={`gender-${i}`}
                        checked={a.gender === 'M'}
                        onChange={() => {
                          if (a.gender !== 'M')
                            updateAttendee(i, 'gender', 'M');
                        }}
                        className="w-4 h-4 cursor-pointer accent-primary"
                      />
                    </td>
                    <td className="border px-1 py-0.5 text-center">
                      <input
                        type="radio"
                        name={`gender-${i}`}
                        checked={a.gender === 'F'}
                        onChange={() => {
                          if (a.gender !== 'F')
                            updateAttendee(i, 'gender', 'F');
                        }}
                        className="w-4 h-4 cursor-pointer accent-primary"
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
              onClick={() => addRows(5)}
            >
              <Plus className="h-4 w-4 mr-1" /> Add 5 Rows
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
      </Card>

      {/* Meeting Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Meeting Content / အစည်းအဝေးအကြောင်းအရာ
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Discussion / ဆွေးနွေးချက်</Label>
            <Textarea
              value={discussion}
              onChange={(e) => setDiscussion(e.target.value)}
              rows={3}
              placeholder="ဆွေးနွေးချက်..."
              className="mt-1"
            />
          </div>
          <div>
            <Label>Decision / ဆုံးဖြတ်ချက်</Label>
            <Textarea
              value={decision}
              onChange={(e) => setDecision(e.target.value)}
              rows={3}
              placeholder="ဆုံးဖြတ်ချက်..."
              className="mt-1"
            />
          </div>
          <div>
            <Label>Future Work / ရှေ့ဆက်လုပ်ဆောင်ရန်</Label>
            <Textarea
              value={futureWork}
              onChange={(e) => setFutureWork(e.target.value)}
              rows={3}
              placeholder="ရှေ့ဆက်လုပ်ဆောင်ရန်..."
              className="mt-1"
            />
          </div>
          <div>
            <Label>
              Public Consultation Submissions / ပြည်သူ့ဆွေးနွေးတင်ပြချက်
            </Label>
            <Textarea
              value={publicConsultation}
              onChange={(e) => setPublicConsultation(e.target.value)}
              rows={3}
              placeholder="ပြည်သူ့ဆွေးနွေးတင်ပြချက်..."
              className="mt-1"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-center pb-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/vcm')}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Saving...'
            : isEdit
              ? 'Update Minutes'
              : 'Save Minutes'}
        </Button>
      </div>
    </form>
  );
}
