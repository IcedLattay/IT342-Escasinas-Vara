import { useContext, useEffect } from "react";
import MyLoansPageView from "./MyLoansPageView";
import { PagesContext } from "../../../../shared/context/PagesContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { fetchMyLoans } from "../../api/LoansService";

export default function MyLoansPageContainer() {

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

    async function loadMoreLoans() {
        if (pagesContext.myLoansPage.isLoadingLoansRef.current || !pagesContext.myLoansPage.hasMore) return;

        pagesContext.myLoansPage.isLoadingLoansRef.current = true;
        pagesContext.myLoansPage.setIsLoadingLoans(true);

        try {
            const res = await fetchMyLoans(pagesContext.myLoansPage.page, 9);
            const data = res.data.data;

            // const data = {
            //     myLoans: [
            //         {
            //             id: 3,
            //             loanAmount: "50000.00",
            //             loanTerm: 6,
            //             unpaidInstallmentsCount: 9,
            //             currentInstallmentRemainingAmount: "3000.00",
            //             currentInstallmentDueAt: "December 24, 2026"
            //         },
            //         {
            //             id: 6,
            //             loanAmount: "12000.00",
            //             loanTerm: 12,
            //             unpaidInstallmentsCount: 5,
            //             currentInstallmentRemainingAmount: "400.00",
            //             currentInstallmentDueAt: "January 15, 2027"
            //         },
            //         {
            //             id: 23,
            //             loanAmount: "8500.00",
            //             loanTerm: 4,
            //             unpaidInstallmentsCount: 2,
            //             currentInstallmentRemainingAmount: "520.00",
            //             currentInstallmentDueAt: "November 2, 2026"
            //         }
            //     ],
            //     hasMore: false
            // };

            console.log("List of Issued Loans:", data.myLoans);

            pagesContext.myLoansPage.appendLoadedLoans(data.myLoans);

            pagesContext.myLoansPage.setHasMore(data.hasMore);
            pagesContext.myLoansPage.incrementPage();
        } catch (err) {
            console.error("Failed to fetch my loans:", err);
        } finally {
            pagesContext.myLoansPage.setIsLoadingLoans(false);
            pagesContext.myLoansPage.isLoadingLoansRef.current = false;
        }
    }
    
    // useEffects
    useEffect(() => {
        loadMoreLoans();
    }, []);
    
    useEffect(() => {
        if (
            pagesContext.myLoansPage.loadedLoans.length > 0 &&
            !pagesContext.myLoansPage.isLoadingLoansRef.current &&
            pagesContext.myLoansPage.hasMore &&
            !pageIsScrollable()
        ) {
            loadMoreLoans();
        }
    }, [pagesContext.myLoansPage.loadedLoans.length, pagesContext.myLoansPage.hasMore]);
    
    useEffect(() => {
    
        function handleScroll() {

            if (
                pageIsScrollable() &&
                reachedBottom() &&
                pagesContext.myLoansPage.hasMore &&
                !pagesContext.myLoansPage.isLoadingLoansRef.current
            ) {
                loadMoreLoans();
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [pagesContext.myLoansPage.hasMore]);

    useEffect(() => {
        function handleResize() {
            if (
                pagesContext.myLoansPage.loadedLoans.length > 0 &&
                pagesContext.myLoansPage.hasMore &&
                !pagesContext.myLoansPage.isLoadingLoansRef.current &&
                !pageIsScrollable()
            ) {
                loadMoreLoans();
            }
        }
    
        window.addEventListener("resize", handleResize);
    
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [pagesContext.myLoansPage.loadedLoans.length, pagesContext.myLoansPage.hasMore]);

    return (
        <MyLoansPageView
            loans={pagesContext.myLoansPage.loadedLoans}
            sideBarsContext={sideBarsContext}
            isLoading={pagesContext.myLoansPage.isLoadingLoans}
        />
    );
}