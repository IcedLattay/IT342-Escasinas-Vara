import { useContext, useEffect, useRef, useState } from "react";
import MakeLoanOfferModalView from "./MakeLoanOfferModalView";
import { AuthContext } from "../../../../security/AuthContext";
import { sanitizeTwoDecimalInput } from "../../../wallet/utils/WalletHelpFunctions";
import { createLoanOffer } from "../../api/LoanOffersService";
import { PagesContext } from "../../../../shared/context/PagesContext";

export default function MakeLoanOfferContainer({
    onExit,
    loanOffersMade,
}) {

    const { wallet, refreshWalletData } = useContext(AuthContext);
    const pagesContext = useContext(PagesContext);

    // useStates
    const [amount, setAmount] = useState("");
    const [loanTerm, setLoanTerm] = useState("");
    const [interestRates, setInterestRates] = useState({
        monthly: "",
        quarterly: "",
        annually: ""
    });
    const [balanceIsSufficient, setBalanceIsSufficient] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [fieldValidationTracker, setFieldValidationTracker] = useState({
        amountIsValid: false,
        loanTermIsValid: false,
        interestRatesIsValid: false,
    });

    const rawLoanTerm = loanTerm;
    const parsedLoanTerm = Number(rawLoanTerm);

    const hasLoanTerm = rawLoanTerm !== "";

    const fieldsStates = {
        monthlyFieldIsOpen: hasLoanTerm && parsedLoanTerm > 1,
        quarterlyFieldIsOpen: hasLoanTerm && parsedLoanTerm > 7,
        annualFieldIsOpen: hasLoanTerm && parsedLoanTerm > 23
    };

    // useRefs
    const amountField = useRef(null);

    // useEffects
    useEffect(() => {
        amountField.current.focus();
    }, [])

    // functions
    function handleLoanTermFieldOnChange(value) {
        if (!/^\d*$/.test(value)) return;

        if (value !== "" && Number(value) < 1) return;

        setLoanTerm(value);

        if (value === "") {
            setFieldValidationTracker(prev => ({
                ...prev,
                loanTermIsValid: false,
                interestRatesIsValid: false
            }));
        } else {
            setFieldValidationTracker(prev => ({
                ...prev,
                loanTermIsValid: true
            }));
        }
    }

    function handleInterestRateFieldOnChange(interval, value) {
        const cleaned = sanitizeTwoDecimalInput(value);

        if (cleaned === null) return;

        if (cleaned !== "") {
            const num = parseFloat(cleaned);

            if (num < 1 || num > 100) {
                return;
            }
        }

        let monthly;
        let quarterly;
        let annual;

        switch (interval) {
            case "monthly":
                setInterestRates(prev => ({
                    ...prev,
                    monthly: cleaned
                }));

                monthly = cleaned;
                quarterly = interestRates.quarterly;
                annual = interestRates.annually;
                break;

            case "quarterly":
                setInterestRates(prev => ({
                    ...prev,
                    quarterly: cleaned
                }));

                monthly = interestRates.monthly;
                quarterly = cleaned;
                annual = interestRates.annually;
                break;

            case "annually":
                setInterestRates(prev => ({
                    ...prev,
                    annually: cleaned
                }));

                monthly = interestRates.monthly;
                quarterly = interestRates.quarterly;
                annual = cleaned;
                break;
        }

        setFieldValidationTracker(prev => ({
            ...prev,
            interestRatesIsValid:
                monthly !== "" ||
                quarterly !== "" ||
                annual !== ""
        }));
    }

    async function handleLoanOfferCreation(e) {
        e.preventDefault();

        setIsSubmitting(true);

        const interestRatesSet = [];

        if (interestRates.monthly !== "") {
            interestRatesSet.push({
                rateInterval: "MONTHLY",
                rate: parseFloat(interestRates.monthly)
            });
        }
        if (interestRates.quarterly !== "") {
            interestRatesSet.push({
                rateInterval: "QUARTERLY",
                rate: parseFloat(interestRates.quarterly)
            });
        }
        if (interestRates.annually !== "") {
            interestRatesSet.push({
                rateInterval: "ANNUAL",
                rate: parseFloat(interestRates.annually)
            });
        }

        const loanOfferData = {
            amount: parseFloat(amount),
            loanTermInMonths: parseInt(loanTerm),
            interestRates: interestRatesSet
        };

        try {
            const res = await createLoanOffer(loanOfferData);  

            const savedLoanOffer = res.data.data.newLoanOffer;
            
            console.log("New Loan Offer data", savedLoanOffer);

            refreshWalletData();
            pagesContext.offersMadePage.refreshOffersMade();
            onExit();
        } catch (err) {
            console.log("Error:", err);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <MakeLoanOfferModalView
            onSubmit={handleLoanOfferCreation}
            fieldsStates={fieldsStates}
            fieldsValidationFunctions={{
                handleLoanTermFieldOnChange: handleLoanTermFieldOnChange,
                handleInterestRateFieldOnChange: handleInterestRateFieldOnChange
            }}
            fieldValidationTracker={{
                amount: {
                    isValid: fieldValidationTracker.amountIsValid,
                    setIsValid: (value) => 
                        setFieldValidationTracker(prev => ({
                            ...prev, 
                            amountIsValid: value
                        }))
                },
                loanTerm: {
                    isValid: fieldValidationTracker.loanTermIsValid,
                    setIsValid: (value) => 
                        setFieldValidationTracker(prev => ({
                            ...prev, 
                            loanTermIsValid: value
                        }))
                },
                interestRates: {
                    isValid: fieldValidationTracker.interestRatesIsValid,
                    setIsValid: (value) => 
                        setFieldValidationTracker(prev => ({
                            ...prev, 
                            interestRatesIsValid: value
                        }))
                }
            }}
            fieldValues={{
                amount: {
                    amount: amount,
                    set: setAmount
                },
                loanTerm: {
                    loanTerm: loanTerm,
                    set: setLoanTerm
                },
                interestRates: {
                    monthly: {
                        interestRate: interestRates.monthly,
                        setInterestRate: (value) => 
                            setInterestRates((prev) => ({
                                ...prev,
                                monthly: value
                            }))
                    },
                    quarterly: {
                        interestRate: interestRates.quarterly,
                        setInterestRate: (value) => 
                            setInterestRates((prev) => ({
                                ...prev,
                                quarterly: value
                            }))
                    },
                    annually: {
                        interestRate: interestRates.annually,
                        setInterestRate: (value) => 
                            setInterestRates((prev) => ({
                                ...prev,
                                annually: value
                            }))
                    }
                }
            }}
            balance={{
                isSufficient: balanceIsSufficient,
                setIsSufficient: setBalanceIsSufficient
            }}
            amountField={amountField}
            isSubmitting={isSubmitting}
            wallet={wallet}
            onExit={onExit}
        />
    );  
}