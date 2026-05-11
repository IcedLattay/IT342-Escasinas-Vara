import { createContext, useRef, useState } from "react";
import { fetchLoanOffers, fetchMyOffersMade } from "../../features/loan-offers/api/LoanOffersService";
import { fetchMyLoans } from "../../features/loans/api/LoansService";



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

    const [issuedLoansPageContext, setIssuedLoansPageContext] = useState({
        loadedLoans: [],
        page: 0,
        hasMore: true,
        isLoadingLoans: false
    });

    const isPageLoadingIssuedLoans = useRef(false);

    const [myLoansPageContext, setMyLoansPageContext] = useState({
        loadedLoans: [],
        page: 0,
        hasMore: true,
        isLoadingLoans: false
    });

    const isPageLoadingMyLoans = useRef(false);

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

        setOffersMadePageContext(prev => ({
            ...prev,
            loadedOffers: [],
            page: 0,
            hasMore: true,
            isLoadingOffers: true
        }));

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

    async function refreshIssuedLoans() {
        
        setIssuedLoansPageContext(prev => ({...prev, isLoadingLoans: true}));

        try {
            // const res = await fetchMyIssuedLoans(0, 9);

            // const data = res.data.data;

            // setIssuedLoansPageContext(prev => ({
            //     ...prev,
            //     loadedLoans: data.issuedLoans,
            //     page: 1,
            //     hasMore: data.hasMore
            // }));
        } catch (err) {
            console.log(err);
        } finally {
            setIssuedLoansPageContext(prev => ({...prev, isLoadingLoans: false}));
        }
    }

    async function refreshMyLoans() {
        setMyLoansPageContext(prev => ({
            ...prev,
            loadedLoans: [],
            page: 0,
            hasMore: true,
            isLoadingLoans: true
        }));

        try {
            const res = await fetchMyLoans(0, 9);

            const data = res.data.data;
            
            setMyLoansPageContext(prev => ({
                ...prev,
                loadedLoans: data.myLoans,
                page: 1,
                hasMore: data.hasMore
            }));
        } catch (err) {
            console.log(err);
        } finally {
            setMyLoansPageContext(prev => ({...prev, isLoadingLoans: false}));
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

            issuedLoansPage: {
                loadedLoans: issuedLoansPageContext.loadedLoans,
                appendLoadedLoans: (data) => setIssuedLoansPageContext(prev => ({
                    ...prev, 
                    loadedLoans: [
                        ...prev.loadedLoans, 
                        ...data
                    ]
                })),
                page: issuedLoansPageContext.page,
                incrementPage: () => setIssuedLoansPageContext(prev => ({
                    ...prev, 
                    page: prev.page + 1
                })),
                hasMore: issuedLoansPageContext.hasMore,
                setHasMore: (data) => setIssuedLoansPageContext(prev => ({...prev, hasMore: data})),
                isLoadingLoans: issuedLoansPageContext.isLoadingLoans,
                setIsLoadingLoans: (data) => setIssuedLoansPageContext(prev => ({...prev, isLoadingLoans: data})),
                isLoadingLoansRef: isPageLoadingIssuedLoans,
                refreshIssuedLoans
            },

            myLoansPage: {
                loadedLoans: myLoansPageContext.loadedLoans,
                appendLoadedLoans: (data) => setMyLoansPageContext(prev => ({
                    ...prev, 
                    loadedLoans: [
                        ...prev.loadedLoans, 
                        ...data
                    ]
                })),
                page: myLoansPageContext.page,
                incrementPage: () => setMyLoansPageContext(prev => ({
                    ...prev, 
                    page: prev.page + 1
                })),
                hasMore: issuedLoansPageContext.hasMore,
                setHasMore: (data) => setMyLoansPageContext(prev => ({...prev, hasMore: data})),
                isLoadingLoans: myLoansPageContext.isLoadingLoans,
                setIsLoadingLoans: (data) => setMyLoansPageContext(prev => ({...prev, isLoadingLoans: data})),
                isLoadingLoansRef: isPageLoadingMyLoans,
                refreshMyLoans
            },
        }}>
            {children}
        </PagesContext.Provider>
    );
}