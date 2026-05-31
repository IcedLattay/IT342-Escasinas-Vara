import { createContext, useState, useEffect, use } from "react";
import axios from "axios";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    
    // useStates
    const [userIsAuthenticated, setUserIsAuthenticated] = useState(null);
    const [user, setUser] = useState(null);
    const [wallet, setWallet] = useState(null);
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    async function refreshUserData() {
        setIsLoading(true);
        try {
            const res = await fetchCurrentUser();

            const userData = res.data.data.user;

            const defaultAvatar = "/pp.png"; 

            const userWithFallback = {
                ...userData,
                photoUrl: userData.photoUrl || defaultAvatar
            };

            setUser(userWithFallback); 
            
            setUserIsAuthenticated(true);
        } catch (err) {
            setUserIsAuthenticated(false);
            setUser(null)
        } finally {
            setIsLoading(false);
        }
    }

    async function refreshWalletData() {
        try {
            const res = await fetchMyWallet();

            const data = res.data.data.wallet;

            setWallet(data);
        } catch (err) {
            setWallet(null);
        }
    }

    async function refreshRecentTransactions() {
        try {
            const res = await fetchMyRecentTransactions();
            
            const data = res.data.data.recentTransactions;

            setRecentTransactions(data);
        } catch (err) {
            setRecentTransactions(null);
        }
    }

    // useEffects
    useEffect(() => {

        async function fetchUser() {
            setIsLoading(true);
            try {
                const res = await axios.get("http://localhost:8080/api/users/me", 
                    { 
                        withCredentials: true,
                    });

                const userData = await res.data.data.user;
                setUser(userData);
                setUserIsAuthenticated(true);
            } catch (err) {
                setUserIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        }

        fetchUser();
    }, []);

    useEffect(() => {
        console.log("Auth Status changed:", userIsAuthenticated);
        console.log("User Data changed:", user);
    }, [userIsAuthenticated, user]);

    return (
        <AuthContext.Provider value={{ userIsAuthenticated, setUserIsAuthenticated, user, setUser, isLoading, setIsLoading }}>
        {children}
        </AuthContext.Provider>
    );
}
