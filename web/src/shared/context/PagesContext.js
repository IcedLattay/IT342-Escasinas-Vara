import { createContext, useRef, useState } from "react";
import { fetchLoanOffers, fetchMyOffersMade } from "../../features/loan-offers/api/LoanOffersService";



export const PagesContext = createContext();

export function PagesProvider({children}) {

    // useStates
    const [homePageContext, setHomePageContext] = useState({
        loadedOffers: [],
        page: 0,
        hasMore: true,
        isLoadingOffers: false
    });

    const isPageLoadingOffers = useRef(false);

    const [loanRequestsPageContext, setLoanRequestsPageContext] = useState({
        loadedRequests: [],
        page: 0,
        hasMore: true,
        isLoadingRequests: false
    });

    const isPageLoadingRequests = useRef(false);

    const [offersMadePageContext, setOffersMadePageContext] = useState({
        loadedOffers: [],
        page: 0,
        hasMore: true,
        isLoadingOffers: false
    });

    const isPageLoadingOffersMade = useRef(false);

    async function refreshLoanOffers() {
        
        setHomePageContext(prev => ({...prev, isLoadingOffers: true}));

        try {
            const res = await fetchLoanOffers(0, 9);

            const data = res.data.data;
            
            setHomePageContext(prev => ({
                ...prev,
                loadedOffers: data.openLoanOffers,
                page: 1,
                hasMore: data.hasMore
            }));
        } catch (err) {
            console.error(err);
        } finally {
            setHomePageContext(prev => ({...prev, isLoadingOffers: false}));
        }
    }
    
    async function refreshOffersMade() {
        
        setOffersMadePageContext(prev => ({...prev, isLoadingOffers: true}));

        try {
            const res = await fetchMyOffersMade(0, 9);

            const data = res.data.data;
            
            setOffersMadePageContext(prev => ({
                ...prev,
                loadedOffers: data.openLoanOffersMade,
                page: 1,
                hasMore: data.hasMore
            }));

        } catch (err) {
            console.error(err);
        } finally {
            setOffersMadePageContext(prev => ({...prev, isLoadingOffers: false}));
        }
    }

    return (
        <PagesContext.Provider value={{
            homePage: {
                loadedOffers: homePageContext.loadedOffers,
                appendLoadedOffers: (data) => setHomePageContext(prev => ({
                    ...prev, 
                    loadedOffers: [
                        ...prev.loadedOffers, 
                        ...data
                    ]
                })),
                page: homePageContext.page,
                incrementPage: () => setHomePageContext(prev => ({
                    ...prev, 
                    page: prev.page + 1
                })),
                hasMore: homePageContext.hasMore,
                setHasMore: (data) => setHomePageContext(prev => ({...prev, hasMore: data})),
                isLoadingOffers: homePageContext.isLoadingOffers,
                setIsLoadingOffers: (data) => setHomePageContext(prev => ({...prev, isLoadingOffers: data})),
                isLoadingOffersRef: isPageLoadingOffers,
                refreshLoanOffers
            },

            loanRequestsPage: {
                loadedRequests: loanRequestsPageContext.loadedRequests,
                appendLoadedRequests: (data) => setLoanRequestsPageContext(prev => ({
                    ...prev, 
                    loadedRequests: [
                        ...prev.loadedRequests, 
                        ...data
                    ]
                })),
                page: loanRequestsPageContext.page,
                incrementPage: () => setLoanRequestsPageContext(prev => ({
                    ...prev, 
                    page: prev.page + 1
                })),
                hasMore: loanRequestsPageContext.hasMore,
                setHasMore: (data) => setLoanRequestsPageContext(prev => ({...prev, hasMore: data})),
                isLoadingRequests: loanRequestsPageContext.isLoadingRequests,
                setIsLoadingRequests: (data) => setLoanRequestsPageContext(prev => ({...prev, isLoadingRequests: data})),
                isLoadingRequestsRef: isPageLoadingRequests,
            },

            offersMadePage: {
                loadedOffers: offersMadePageContext.loadedOffers,
                appendLoadedOffers: (data) => setOffersMadePageContext(prev => ({
                    ...prev, 
                    loadedOffers: [
                        ...prev.loadedOffers, 
                        ...data
                    ]
                })),
                page: offersMadePageContext.page,
                incrementPage: () => setOffersMadePageContext(prev => ({
                    ...prev, 
                    page: prev.page + 1
                })),
                hasMore: offersMadePageContext.hasMore,
                setHasMore: (data) => setOffersMadePageContext(prev => ({...prev, hasMore: data})),
                isLoadingOffers: offersMadePageContext.isLoadingOffers,
                setIsLoadingOffers: (data) => setOffersMadePageContext(prev => ({...prev, isLoadingOffers: data})),
                isLoadingOffersRef: isPageLoadingOffersMade,
                refreshOffersMade
            },
        }}>
            {children}
        </PagesContext.Provider>
    );
}