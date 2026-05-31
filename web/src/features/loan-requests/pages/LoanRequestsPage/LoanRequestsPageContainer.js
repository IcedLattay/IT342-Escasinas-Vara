import { useContext, useEffect } from "react";
import LoanRequestsPageView from "./LoanRequestsPageView";
import { PagesContext } from "../../../../shared/context/PagesContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { fetchRequestsMade } from "../../api/LoanRequestsService";
export default function LoanRequestsPageContainer() {

    const pagesContext = useContext(PagesContext);
    const sideBarsContext = useContext(SideBarViewsContext);

    function pageIsScrollable() {
        return document.documentElement.scrollHeight >
               window.innerHeight;
    }

    function reachedBottom() {
        return (
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 200
        );
    }

    async function loadMoreRequests() {
        if (pagesContext.loanRequestsPage.isLoadingRequestsRef.current || !pagesContext.loanRequestsPage.hasMore) return;

        pagesContext.loanRequestsPage.isLoadingRequestsRef.current = true;
        pagesContext.loanRequestsPage.setIsLoadingRequests(true);

        try {
            const res = await fetchRequestsMade(pagesContext.loanRequestsPage.page, 9);

            const data = res.data.data;

            pagesContext.loanRequestsPage.appendLoadedRequests(data.pendingLoanRequests);

            pagesContext.loanRequestsPage.setHasMore(data.hasMore);
            pagesContext.loanRequestsPage.incrementPage();

        } catch (err) {
            console.error("Failed to fetch loan requests:", err);
        } finally {
            pagesContext.loanRequestsPage.setIsLoadingRequests(false);
            pagesContext.loanRequestsPage.isLoadingRequestsRef.current = false;
        }
    }

    useEffect(() => {
        loadMoreRequests();
    }, []);

    useEffect(() => {
        if (
            pagesContext.loanRequestsPage.loadedRequests.length > 0 &&
            !pagesContext.loanRequestsPage.isLoadingRequestsRef.current &&
            pagesContext.loanRequestsPage.hasMore &&
            !pageIsScrollable()
        ) {
            loadMoreRequests();
        }
    }, [pagesContext.loanRequestsPage.loadedRequests.length, pagesContext.loanRequestsPage.hasMore]);
    
    useEffect(() => {
    
        function handleScroll() {

            if (
                pageIsScrollable() &&
                reachedBottom() &&
                pagesContext.loanRequestsPage.hasMore &&
                !pagesContext.loanRequestsPage.isLoadingRequestsRef.current
            ) {
                loadMoreRequests();
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [pagesContext.loanRequestsPage.hasMore]);

    useEffect(() => {
        function handleResize() {
            if (
                pagesContext.loanRequestsPage.loadedRequests.length > 0 &&
                pagesContext.loanRequestsPage.hasMore &&
                !pagesContext.loanRequestsPage.isLoadingRequestsRef.current &&
                !pageIsScrollable()
            ) {
                loadMoreRequests();
            }
        }
    
        window.addEventListener("resize", handleResize);
    
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [pagesContext.loanRequestsPage.loadedRequests.length, pagesContext.loanRequestsPage.hasMore]);

    return (
        <LoanRequestsPageView
            sideBarsContext={sideBarsContext}
            requests={pagesContext.loanRequestsPage.loadedRequests}
            isLoading={pagesContext.loanRequestsPage.isLoadingRequests}
        />
    );
}