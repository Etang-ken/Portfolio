import type { ReactNode } from 'react';
import { errorMessage } from '@/services/api';
import { ErrorState } from './ErrorState';
import { Skeleton } from './Skeleton';

interface QueryLike<T> {
  data?: T;
  isLoading: boolean;
  isError: boolean;
  error?: unknown;
  refetch: () => unknown;
}

interface Props<T> {
  query: QueryLike<T>;
  isEmpty?: (data: T) => boolean;
  emptyMessage?: string;
  skeletonLines?: number;
  children: (data: T) => ReactNode;
}

export function DataBoundary<T>({ query, isEmpty, emptyMessage = 'Nothing to show yet.', skeletonLines, children }: Props<T>) {
  if (query.isLoading) return <Skeleton lines={skeletonLines} />;
  if (query.isError || query.data === undefined) return <ErrorState message={errorMessage(query.error)} onRetry={() => void query.refetch()} />;
  if (isEmpty?.(query.data)) return <p>{emptyMessage}</p>;
  return <>{children(query.data)}</>;
}
