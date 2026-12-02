'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function UserActionsFilter() {
  const [actionType, setActionType] = useState<string>('');

  return (
    <div className="flex items-center space-x-2">
      <Select value={actionType} onValueChange={setActionType}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Filter by type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Action Types</SelectLabel>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="create">Create</SelectItem>
            <SelectItem value="update">Update</SelectItem>
            <SelectItem value="delete">Delete</SelectItem>
            <SelectItem value="read">Read</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
