'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Combobox } from '@/components/ui/combobox';
import { toast } from 'sonner';
import { getLocalstoreValue } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export interface Member {
  name: string;
  responsible: string;
  age: string;
  gender: 'M' | 'F' | '';
  workPerformed: string;
  race: string;
  education: string;
  startingDate: string; // YYYY-MM
}

export const emptyMember = (): Member => ({
  name: '',
  responsible: '',
  age: '',
  gender: '',
  workPerformed: '',
  race: '',
  education: '',
  startingDate: '',
});

const INITIAL_ROWS = 15;

export interface VhcFormData {
  clinicName: string;
  registerDate: string;
  village: string;
  place: string;
  members: Member[];
}

interface Props {
  initialData?: VhcFormData;
  registerId?: number;
  isEdit?: boolean;
}

export default function VhcForm({
  initialData,
  registerId,
  isEdit = false,
}: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Header
  const [clinicName, setClinicName] = useState(initialData?.clinicName ?? '');
  const [registerDate, setRegisterDate] = useState(
    initialData?.registerDate ?? format(new Date(), 'yyyy-MM-dd')
  );
  const [village, setVillage] = useState(initialData?.village ?? '');
  const [place, setPlace] = useState(initialData?.place ?? '');

  // Dropdown data
  const { data: villagesData, isLoading: villagesLoading } = useSWR(
    '/api/villages/lightweight',
    fetcher
  );
  const { data: clinicsData, isLoading: clinicsLoading } = useSWR(
    '/api/clinics',
    fetcher
  );

  // Members rows
  const [members, setMembers] = useState<Member[]>(() => {
    const base = initialData?.members ?? [];
    if (base.length >= INITIAL_ROWS) return base;
    return [
      ...base,
      ...Array.from({ length: INITIAL_ROWS - base.length }, emptyMember),
    ];
  });

  useEffect(() => {
    document.title = isEdit ? 'Edit VHC Register' : 'New VHC Register';
  }, [isEdit]);

  // Auto-counts from rows
  const stats = useMemo(() => {
    let m = 0,
      f = 0;
    members.forEach((member) => {
      if (!member.name.trim()) return;
      if (member.gender === 'M') m++;
      if (member.gender === 'F') f++;
    });
    return { maleCount: m, femaleCount: f, totalCount: m + f };
  }, [members]);

  const updateMember = useCallback(
    (i: number, field: keyof Member, value: string) =>
      setMembers((prev) => {
        if (prev[i][field] === value) return prev;
        const u = [...prev];
        u[i] = { ...u[i], [field]: value };
        return u;
      }),
    []
  );

  const addRows = useCallback(
    (n: number) =>
      setMembers((prev) => [
        ...prev,
        ...Array.from({ length: n }, emptyMember),
      ]),
    []
  );

  const removeLastRows = useCallback(
    () =>
      setMembers((prev) => {
        let end = prev.length;
        while (end > INITIAL_ROWS && !prev[end - 1].name.trim()) end--;
        return prev.slice(0, Math.max(INITIAL_ROWS, end));
      }),
    []
  );

  // Memoize combobox options to prevent unnecessary re-renders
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicName || !registerDate) {
      toast('Error', { description: 'Clinic name and date are required' });
      return;
    }
    setIsSubmitting(true);
    try {
      const filledMembers = members.filter((m) => m.name.trim() !== '');
      const payload = {
        clinicName,
        registerDate,
        village,
        place,
        maleCount: stats.maleCount,
        femaleCount: stats.femaleCount,
        totalCount: stats.totalCount,
        members: filledMembers,
        projectId: getLocalstoreValue('project') || '',
      };
      const url = isEdit ? `/api/vhc/${registerId}` : '/api/vhc';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast('Success', {
        description: isEdit ? 'Register updated' : 'Register saved',
      });
      router.push('/vhc');
    } catch {
      toast('Error', { description: 'Failed to save register' });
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
              <Label>Date / ရက်စွဲ</Label>
              <Input
                type="date"
                max={new Date().toISOString().split('T')[0]}
                value={registerDate}
                onChange={(e) => setRegisterDate(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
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

      {/* Members Register */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">
              Committee Members / ကော်မတီဝင်များ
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
                  <th className="border px-2 py-1 text-left min-w-[160px]">
                    Name / အမည်
                  </th>
                  <th className="border px-2 py-1 text-left min-w-[140px]">
                    Responsible / တာဝန်
                  </th>
                  <th className="border px-2 py-1 text-center w-16">Age</th>
                  <th className="border px-2 py-1 text-center w-12">M</th>
                  <th className="border px-2 py-1 text-center w-12">F</th>
                  <th className="border px-2 py-1 text-left min-w-[140px]">
                    Work Performed
                  </th>
                  <th className="border px-2 py-1 text-left min-w-[100px]">
                    Race
                  </th>
                  <th className="border px-2 py-1 text-left min-w-[120px]">
                    Education
                  </th>
                  <th className="border px-2 py-1 text-center min-w-[140px]">
                    Starting (Month/Year)
                  </th>
                </tr>
              </thead>
              <tbody>
                {members.map((m, i) => (
                  <tr key={i} className="hover:bg-muted/30">
                    <td className="border px-2 py-0.5 text-center text-muted-foreground text-xs">
                      {i + 1}
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        value={m.name}
                        onChange={(e) =>
                          updateMember(i, 'name', e.target.value)
                        }
                        className="h-7 border-0 focus-visible:ring-0 px-1"
                      />
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        value={m.responsible}
                        onChange={(e) =>
                          updateMember(i, 'responsible', e.target.value)
                        }
                        className="h-7 border-0 focus-visible:ring-0 px-1"
                      />
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        value={m.age}
                        onChange={(e) => updateMember(i, 'age', e.target.value)}
                        className="h-7 border-0 focus-visible:ring-0 px-1 text-center"
                        type="number"
                      />
                    </td>
                    <td className="border px-1 py-0.5 text-center">
                      <input
                        type="radio"
                        name={`gender-${i}`}
                        checked={m.gender === 'M'}
                        onChange={() => {
                          if (m.gender !== 'M') updateMember(i, 'gender', 'M');
                        }}
                        className="w-4 h-4 cursor-pointer accent-primary"
                      />
                    </td>
                    <td className="border px-1 py-0.5 text-center">
                      <input
                        type="radio"
                        name={`gender-${i}`}
                        checked={m.gender === 'F'}
                        onChange={() => {
                          if (m.gender !== 'F') updateMember(i, 'gender', 'F');
                        }}
                        className="w-4 h-4 cursor-pointer accent-primary"
                      />
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        value={m.workPerformed}
                        onChange={(e) =>
                          updateMember(i, 'workPerformed', e.target.value)
                        }
                        className="h-7 border-0 focus-visible:ring-0 px-1"
                      />
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        value={m.race}
                        onChange={(e) =>
                          updateMember(i, 'race', e.target.value)
                        }
                        className="h-7 border-0 focus-visible:ring-0 px-1"
                      />
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        value={m.education}
                        onChange={(e) =>
                          updateMember(i, 'education', e.target.value)
                        }
                        className="h-7 border-0 focus-visible:ring-0 px-1"
                      />
                    </td>
                    <td className="border px-1 py-0.5">
                      <Input
                        type="month"
                        value={m.startingDate}
                        onChange={(e) =>
                          updateMember(i, 'startingDate', e.target.value)
                        }
                        className="h-7 border-0 focus-visible:ring-0 px-1"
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
            {members.length > INITIAL_ROWS && (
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
              Total rows: {members.length}
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-center pb-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/vhc')}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Saving...'
            : isEdit
              ? 'Update Register'
              : 'Save Register'}
        </Button>
      </div>
    </form>
  );
}
