import axios from "axios";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import Modal from "../../../../shared/components/overlays/Modal";
import HomePageView from "./HomePageView";


export default function HomePageContainer() {

    const TOTAL_FAKE_OFFERS = 40;
    const PAGE_SIZE = 8;

    const fakeOffers = Array.from(
        { length: TOTAL_FAKE_OFFERS },
        (_, index) => ({
            id: index + 1
        })
    );

    const [loadedOffers, setLoadedOffers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);

    const { setUser, setUserIsAuthenticated } = useContext(AuthContext);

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

    function loadMoreOffers() {
        if (isLoadingRef.current || !hasMore) return;

        isLoadingRef.current = true;
        setIsLoading(true);

        setTimeout(() => {
            setLoadedOffers(prev => {
                const start = prev.length;
                const end = start + PAGE_SIZE;

                const nextBatch = fakeOffers.slice(start, end);

                if (end >= fakeOffers.length) {
                    setHasMore(false);
                }

                return [...prev, ...nextBatch];
            });

            setIsLoading(false);
            isLoadingRef.current = false;
        }, 1000);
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
            offers={loadedOffers}
            isLoading={isLoading}
        />
    );
}