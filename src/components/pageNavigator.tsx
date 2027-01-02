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

    if (!pagination || pagination.totalPages <= 1) return null;

    const { currentPage, totalPages } = pagination;

    const startPage = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
    const pages = Array.from(
        { length: Math.min(3, totalPages) },
        (_, i) => startPage + i
    );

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