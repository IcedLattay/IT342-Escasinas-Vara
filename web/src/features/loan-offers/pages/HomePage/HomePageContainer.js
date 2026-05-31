import axios from "axios";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import Modal from "../../../../shared/components/overlays/Modal";
import HomePageView from "./HomePageView";
import { fetchLoanOffers } from "../../api/LoanOffersService";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { PagesContext } from "../../../../shared/context/PagesContext";


export default function HomePageContainer() {

    const pagesContext = useContext(PagesContext);
    const { setUser, setUserIsAuthenticated } = useContext(AuthContext);
    const sideBarsContext = useContext(SideBarViewsContext);


    async function handleLogout() {
        try {
            const res = await axios.post("http://localhost:8080/api/auth/logout", 
                {}, 
                { 
                    withCredentials: true 
                }
            );

            setUserIsAuthenticated(false);
            setUser(null);

        } catch (err) {
            console.error("Logout failed:", err);
        }
    }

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
        if (pagesContext.homePage.isLoadingOffersRef.current || !pagesContext.homePage.hasMore) return;

        pagesContext.homePage.isLoadingOffersRef.current = true;
        pagesContext.homePage.setIsLoadingOffers(true);

        try {
            const res = await fetchLoanOffers(pagesContext.homePage.page, 9);

            const data = res.data.data;

            pagesContext.homePage.appendLoadedOffers(data.openLoanOffers);

            pagesContext.homePage.setHasMore(data.hasMore);
            pagesContext.homePage.incrementPage();

        } catch (err) {
            console.error("Failed to fetch loan offers:", err);
        } finally {
            pagesContext.homePage.setIsLoadingOffers(false);
            pagesContext.homePage.isLoadingOffersRef.current = false;
        }
    }

    // responsible for initial fetch of offers upon mounting
    useEffect(() => {
        loadMoreOffers();
    }, []);

    // responsible for fetching more offers (if there's more) if loan offers don't fill up the whole page
    useEffect(() => {
        if (
            pagesContext.homePage.loadedOffers.length > 0 &&
            !pagesContext.homePage.isLoadingOffersRef.current &&
            pagesContext.homePage.hasMore &&
            !pageIsScrollable()
        ) {
            loadMoreOffers();
        }
    }, [pagesContext.homePage.loadedOffers.length, pagesContext.homePage.hasMore]);

    // responsible for fetching more offers when user scrolls to the bottom of the scroll list (if the page is scrollable that is)
    useEffect(() => {

        function handleScroll() {

            if (
                pageIsScrollable() &&
                reachedBottom() &&
                pagesContext.homePage.hasMore &&
                !pagesContext.homePage.isLoadingOffersRef.current
            ) {
                loadMoreOffers();
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [pagesContext.homePage.hasMore]);

    // responsible for fetching offers if a page resize happens and then the scrollbar disappears while there's still more offers to load
    //  since user can't trigger the use effect that runs when the bottom of the scroll list anymore because of the scroll disappearing  
    useEffect(() => {
        function handleResize() {
            if (
                pagesContext.homePage.loadedOffers.length > 0 &&
                pagesContext.homePage.hasMore &&
                !pagesContext.homePage.isLoadingOffersRef.current &&
                !pageIsScrollable()
            ) {
                loadMoreOffers();
            }
        }
    
        window.addEventListener("resize", handleResize);
    
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [pagesContext.homePage.loadedOffers.length, pagesContext.homePage.hasMore]);

    return (
        <HomePageView 
            sideBarsContext={sideBarsContext}
            offers={pagesContext.homePage.loadedOffers}
            isLoading={pagesContext.homePage.isLoadingOffers}
        />
    );
}