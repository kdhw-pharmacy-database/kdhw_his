'use client';

import React, { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type UserAction = {
  id: string;
  userId: string;
  userName: string;
  action: string;
  actionType: string;
  createdAt: Date;
};

type ApiResponse = {
  data: UserAction[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
};

export function UserActionsTable() {
  const [actions, setActions] = useState<UserAction[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [actionType, setActionType] = useState('all');
  const itemsPerPage = 10;

  // Debounce search query by 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 3000);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchUserActions = async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: currentPage.toString(),
        limit: itemsPerPage.toString(),
      });

      if (debouncedSearch) queryParams.set('search', debouncedSearch);
      if (actionType && actionType !== 'all')
        queryParams.set('actionType', actionType);

      const res = await fetch(`/api/user-actions?${queryParams}`);
      const result: ApiResponse = await res.json();

      setActions(result.data);
      setTotalPages(result.pagination.totalPages);
    } catch (error) {
      console.error('Failed to fetch user actions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserActions();
  }, [actionType, currentPage, debouncedSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleActionTypeChange = (value: string) => {
    setActionType(value);
    setCurrentPage(1);
  };
  const getActionTypeBadge = (actionType: string) => {
    const styles = {
      create: 'bg-green-100 text-green-800 hover:bg-green-100',
      update: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
      delete: 'bg-red-100 text-red-800 hover:bg-red-100',
      read: 'bg-gray-100 text-gray-800 hover:bg-gray-100',
    };

    return (
      styles[actionType as keyof typeof styles] || 'bg-gray-100 text-gray-800'
    );
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
        {/* 🔍 Search */}
        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-md space-x-2"
        >
          <Input
            type="search"
            placeholder="Search user actions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button type="submit" size="icon" variant="ghost">
            <Search className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </Button>
        </form>

        {/* 🔄 Action Type Filter */}
        <div className="flex items-center space-x-2">
          <Select value={actionType} onValueChange={handleActionTypeChange}>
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
                <SelectItem value="export">Export</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Table className="border">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">ID</TableHead>
            <TableHead>User</TableHead>
            <TableHead className="hidden md:table-cell">Action</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="hidden md:table-cell">Created</TableHead>
            {/* <TableHead className="hidden lg:table-cell">Updated</TableHead> */}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center">
                Loading...
              </TableCell>
            </TableRow>
          ) : actions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center">
                No user actions found.
              </TableCell>
            </TableRow>
          ) : (
            actions.map((action) => (
              <TableRow key={action.id}>
                <TableCell className="w-[80px]">{action.id}</TableCell>
                <TableCell>{action.userName}</TableCell>
                <TableCell className="hidden md:table-cell">
                  {action.action}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`${getActionTypeBadge(
                      action.actionType
                    )} rounded-md px-2 py-1 text-sm`}
                  >
                    {action.actionType}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {formatDistanceToNow(new Date(action.createdAt), {
                    addSuffix: true,
                  })}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="p-4 border-t">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) setCurrentPage(currentPage - 1);
                }}
                className={
                  currentPage === 1 ? 'pointer-events-none opacity-50' : ''
                }
              />
            </PaginationItem>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
              )
              .map((page, i, array) => {
                // Add ellipsis as a separate item
                if (i > 0 && array[i - 1] !== page - 1) {
                  return (
                    <React.Fragment key={`ellipsis-${page}`}>
                      <PaginationItem>
                        <span className="px-2">...</span>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentPage(page);
                          }}
                          isActive={currentPage === page}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    </React.Fragment>
                  );
                }

                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage(page);
                      }}
                      isActive={currentPage === page}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e: any) => {
                  e.preventDefault();
                  if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                }}
                className={
                  currentPage === totalPages
                    ? 'pointer-events-none opacity-50'
                    : ''
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
