import { useContext, useEffect, useRef, useState } from "react";
import OffersMadePageView from "./OffersMadePageView";
import { fetchMyOffersMade } from "../../api/LoanOffersService";
import { PagesContext } from "../../../../shared/context/PagesContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";

export default function OffersMadePageContainer() {

    const [makeLoanOfferModalIsOpen, setMakeLoanOfferModalIsOpen] = useState(false);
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

    async function loadMoreOffers() {
        if (pagesContext.offersMadePage.isLoadingOffersRef.current || !pagesContext.offersMadePage.hasMore) return;

        pagesContext.offersMadePage.isLoadingOffersRef.current = true;
        pagesContext.offersMadePage.setIsLoadingOffers(true);

        try {
            const res = await fetchMyOffersMade(pagesContext.offersMadePage.page, 9);
            const data = res.data.data;

            // const data = {
            //     openLoanOffersMade: [
            //         {
            //             loanTerm: 2,
            //             requestsCount: 1,
            //             id: 16,
            //             loanAmount: 3000.00
            //         },
            //         {
            //             loanTerm: 25,
            //             requestsCount: 1,
            //             id: 15,
            //             loanAmount: 7000.00
            //         },
            //         {
            //             loanTerm: 15,
            //             requestsCount: 1,
            //             id: 6,
            //             loanAmount: 4897.00
            //         },
            //         {
            //             loanTerm: 4,
            //             requestsCount: 3,
            //             id: 5,
            //             loanAmount: 20000.00
            //         },
            //         {
            //             loanTerm: 20,
            //             requestsCount: 1,
            //             id: 4,
            //             loanAmount: 15000.00
            //         },
            //         {
            //             loanTerm: 18,
            //             requestsCount: 1,
            //             id: 3,
            //             loanAmount: 1000.00
            //         },
            //         {
            //             loanTerm: 18,
            //             requestsCount: 0,
            //             id: 2,
            //             loanAmount: 1000.00
            //         },
            //         {
            //             loanTerm: 18,
            //             requestsCount: 0,
            //             id: 1,
            //             loanAmount: 1000.00
            //         }
            //     ],
            //     hasMore: false,
            // };

            console.log("Retrieved loan offers:", data.openLoanOffersMade);

            pagesContext.offersMadePage.appendLoadedOffers(data.openLoanOffersMade);

            pagesContext.offersMadePage.setHasMore(data.hasMore);
            pagesContext.offersMadePage.incrementPage();
        } catch (err) {
            console.error("Failed to fetch loan offers made:", err);
        } finally {
            pagesContext.offersMadePage.setIsLoadingOffers(false);
            pagesContext.offersMadePage.isLoadingOffersRef.current = false;
        }
    }

    // useEffects
    useEffect(() => {
        loadMoreOffers();
    }, []);
    
    useEffect(() => {
        if (
            pagesContext.offersMadePage.loadedOffers.length > 0 &&
            !pagesContext.offersMadePage.isLoadingOffersRef.current &&
            pagesContext.offersMadePage.hasMore &&
            !pageIsScrollable()
        ) {
            loadMoreOffers();
        }
    }, [pagesContext.offersMadePage.loadedOffers.length, pagesContext.offersMadePage.hasMore]);
    
    useEffect(() => {
    
        function handleScroll() {

            if (
                pageIsScrollable() &&
                reachedBottom() &&
                pagesContext.offersMadePage.hasMore &&
                !pagesContext.offersMadePage.isLoadingOffersRef.current
            ) {
                loadMoreOffers();
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [pagesContext.offersMadePage.hasMore]);

    useEffect(() => {
        function handleResize() {
            if (
                pagesContext.offersMadePage.loadedOffers.length > 0 &&
                pagesContext.offersMadePage.hasMore &&
                !pagesContext.offersMadePage.isLoadingOffersRef.current &&
                !pageIsScrollable()
            ) {
                loadMoreOffers();
            }
        }
    
        window.addEventListener("resize", handleResize);
    
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [pagesContext.offersMadePage.loadedOffers.length, pagesContext.offersMadePage.hasMore]);

    return (
        <OffersMadePageView
            makeLoanOfferModal={{
                isOpen: makeLoanOfferModalIsOpen,
                setIsOpen: setMakeLoanOfferModalIsOpen
            }}
            loanOffersMade={{
                loanOffersMade: pagesContext.offersMadePage.loadedOffers,
                set: (data) => pagesContext.offersMadePage.loadedOffers.appendLoadedOffers(data)
            }}
            sideBarsContext={sideBarsContext}
            isLoading={pagesContext.offersMadePage.isLoadingOffers}
        />
    );
}