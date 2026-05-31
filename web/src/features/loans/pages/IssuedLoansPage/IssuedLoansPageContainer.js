import { useContext, useEffect } from "react";
import IssuedLoansPageView from "./IssuedLoansPageView";
import { PagesContext } from "../../../../shared/context/PagesContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { fetchLoansIssued } from "../../api/LoansService";

export default function IssuedLoansPageContainer() {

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
        if (pagesContext.issuedLoansPage.isLoadingLoansRef.current || !pagesContext.issuedLoansPage.hasMore) return;

        pagesContext.issuedLoansPage.isLoadingLoansRef.current = true;
        pagesContext.issuedLoansPage.setIsLoadingLoans(true);

        try {
            const res = await fetchLoansIssued(pagesContext.issuedLoansPage.page, 9);
            const data = res.data.data;

            // const data = {
            //     issuedLoans: [
            //         {
            //             id: 1,
            //             loanAmount: "50000.00",
            //             loanTerm: 6,
            //             unpaidInstallmentsCount: 9,
            //             borrower: {
            //                 firstname: "Roselle Shayna",
            //                 lastname: "Tabada"
            //             },
            //             currentInstallmentDueAt: "December 24, 2026"
            //         },
            //         {
            //             id: 2,
            //             loanAmount: "12000.00",
            //             loanTerm: 12,
            //             unpaidInstallmentsCount: 5,
            //             borrower: {
            //                 firstname: "Linda",
            //                 lastname: "Walker"
            //             },
            //             currentInstallmentDueAt: "January 15, 2027"
            //         },
            //         {
            //             id: 3,
            //             loanAmount: "8500.00",
            //             loanTerm: 4,
            //             unpaidInstallmentsCount: 2,
            //             borrower: {
            //                 firstname: "Joshua",
            //                 lastname: "Mendoza"
            //             },
            //             currentInstallmentDueAt: "November 2, 2026"
            //         },
            //         {
            //             id: 4,
            //             loanAmount: "30000.00",
            //             loanTerm: 18,
            //             unpaidInstallmentsCount: 11,
            //             borrower: {
            //                 firstname: "Camille",
            //                 lastname: "Ramos"
            //             },
            //             currentInstallmentDueAt: "February 8, 2027"
            //         },
            //         {
            //             id: 5,
            //             loanAmount: "15000.00",
            //             loanTerm: 10,
            //             unpaidInstallmentsCount: 4,
            //             borrower: {
            //                 firstname: "Nathaniel",
            //                 lastname: "Cruz"
            //             },
            //             currentInstallmentDueAt: "October 30, 2026"
            //         },
            //         {
            //             id: 6,
            //             loanAmount: "6500.00",
            //             loanTerm: 3,
            //             unpaidInstallmentsCount: 1,
            //             borrower: {
            //                 firstname: "Angela",
            //                 lastname: "Villanueva"
            //             },
            //             currentInstallmentDueAt: "September 18, 2026"
            //         },
            //         {
            //             id: 7,
            //             loanAmount: "72000.00",
            //             loanTerm: 24,
            //             unpaidInstallmentsCount: 15,
            //             borrower: {
            //                 firstname: "Mark Anthony",
            //                 lastname: "Soriano"
            //             },
            //             currentInstallmentDueAt: "March 12, 2027"
            //         }
            //     ],
            //     hasMore: false
            // };

            console.log("List of Issued Loans:", data.issuedLoans);

            pagesContext.issuedLoansPage.appendLoadedLoans(data.issuedLoans);

            pagesContext.issuedLoansPage.setHasMore(data.hasMore);
            pagesContext.issuedLoansPage.incrementPage();
        } catch (err) {
            console.error("Failed to fetch issued loans:", err);
        } finally {
            pagesContext.issuedLoansPage.setIsLoadingLoans(false);
            pagesContext.issuedLoansPage.isLoadingLoansRef.current = false;
        }
    }

    // useEffects
    useEffect(() => {
        loadMoreLoans();
    }, []);
    
    useEffect(() => {
        if (
            pagesContext.issuedLoansPage.loadedLoans.length > 0 &&
            !pagesContext.issuedLoansPage.isLoadingLoansRef.current &&
            pagesContext.issuedLoansPage.hasMore &&
            !pageIsScrollable()
        ) {
            loadMoreLoans();
        }
    }, [pagesContext.issuedLoansPage.loadedLoans.length, pagesContext.issuedLoansPage.hasMore]);
    
    useEffect(() => {
    
        function handleScroll() {

            if (
                pageIsScrollable() &&
                reachedBottom() &&
                pagesContext.issuedLoansPage.hasMore &&
                !pagesContext.issuedLoansPage.isLoadingLoansRef.current
            ) {
                loadMoreLoans();
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [pagesContext.issuedLoansPage.hasMore]);

    useEffect(() => {
        function handleResize() {
            if (
                pagesContext.issuedLoansPage.loadedLoans.length > 0 &&
                pagesContext.issuedLoansPage.hasMore &&
                !pagesContext.issuedLoansPage.isLoadingLoansRef.current &&
                !pageIsScrollable()
            ) {
                loadMoreLoans();
            }
        }
    
        window.addEventListener("resize", handleResize);
    
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [pagesContext.issuedLoansPage.loadedLoans.length, pagesContext.issuedLoansPage.hasMore]);

    return (
        <IssuedLoansPageView 
            loans={pagesContext.issuedLoansPage.loadedLoans}
            sideBarsContext={sideBarsContext}
            isLoading={pagesContext.issuedLoansPage.isLoadingLoans}
        />
    );
}