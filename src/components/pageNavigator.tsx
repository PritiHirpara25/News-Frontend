import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import type { PaginationType } from "@/types/news";

interface PageNavigatorProps {
    className?: string;
    pagination?: PaginationType;
    setPage: (page: number) => void;
}

export default function PageNavigator({ className, pagination, setPage }: PageNavigatorProps) {

    if (!pagination) return null;
    if (pagination.totalPages <= 1) return null;

    const { currentPage, totalPages } = pagination;

    // Show up to 3 pages around currentPage
    let startPage = currentPage - 1;
    if (startPage < 1) startPage = 1;
    if (startPage + 2 > totalPages) startPage = Math.max(1, totalPages - 2);

    const pages: number[] = [];
    for (let page = startPage; page <= Math.min(totalPages, startPage + 2); page++) {
        pages.push(page);
    }
    const lastVisiblePage = pages[pages.length - 1];

    return (
        <Pagination className={className}>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        aria-disabled={currentPage === 1}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                        onClick={() => setPage(currentPage - 1)} />
                </PaginationItem>
                {pages.map((page) => (
                    <PaginationItem key={page}>
                        <PaginationLink
                            isActive={currentPage === page}
                            onClick={() => setPage(page)}>{page}</PaginationLink>
                    </PaginationItem>
                ))}
                {lastVisiblePage < totalPages - 1 && (
                    <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem>
                )}
                {lastVisiblePage < totalPages && (
                    <PaginationItem>
                        <PaginationLink
                            isActive={currentPage === totalPages}
                            onClick={() => setPage(totalPages)}>{totalPages}</PaginationLink>
                    </PaginationItem>
                )}
                <PaginationItem>
                    <PaginationNext
                        aria-disabled={currentPage === totalPages}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                        onClick={() => setPage(currentPage + 1)} />
                </PaginationItem>
            </PaginationContent>
        </Pagination >
    )
}