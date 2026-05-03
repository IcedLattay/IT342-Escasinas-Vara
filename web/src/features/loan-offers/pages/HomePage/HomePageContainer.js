import axios from "axios";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import Modal from "../../../../shared/components/overlays/Modal";
import HomePageView from "./HomePageView";
import { fetchLoanOffers } from "../../api/LoanOffersService";
import { LoanOfferSideBarsContext } from "../../components/LoanOfferSideBarsContext";


export default function HomePageContainer() {

    const [loadedOffers, setLoadedOffers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);

    const { setUser, setUserIsAuthenticated } = useContext(AuthContext);
    const sideBarsContext = useContext(LoanOfferSideBarsContext);

    const isLoadingRef = useRef(false);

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
        if (isLoadingRef.current || !hasMore) return;

        isLoadingRef.current = true;
        setIsLoading(true);

        try {
            const res = await fetchLoanOffers(page, 9);

            const data = res.data.data;

            setLoadedOffers(prev => [
                ...prev,
                ...data.openLoanOffers
            ]);

            setHasMore(data.hasMore);
            setPage(prev => prev + 1);

        } catch (err) {
            console.error("Failed to fetch loan offers:", err);
        } finally {
            setIsLoading(false);
            isLoadingRef.current = false;
        }
    }

    useEffect(() => {
        loadMoreOffers();
    }, []);

    useEffect(() => {
        if (
            loadedOffers.length > 0 &&
            !isLoadingRef.current &&
            hasMore &&
            !pageIsScrollable()
        ) {
            loadMoreOffers();
        }
    }, [loadedOffers.length, hasMore]);

    useEffect(() => {

        function handleScroll() {

            if (
                pageIsScrollable() &&
                reachedBottom() &&
                hasMore &&
                !isLoadingRef.current
            ) {
                loadMoreOffers();
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [hasMore]);

    return (
        <HomePageView 
            sideBarsContext={sideBarsContext}
            offers={loadedOffers}
            isLoading={isLoading}
        />
    );
}