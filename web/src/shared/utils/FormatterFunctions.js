

export function formatInterestRate(rate) {

    const num = Number(rate);

    if (num % 1 === 0) {
        return num.toFixed(0);
    } else if (num * 10 % 1 === 0) {
        return num.toFixed(1);
    } else {
        return num.toFixed(2);
    }
}

export function formatLoanAmount(amount) {
    const value = Number(amount);

    if (value >= 1000000) {
        return `${parseFloat((value / 1000000).toFixed(1))}m`;
    }

    if (value >= 1000) {
        return `${parseFloat((value / 1000).toFixed(1))}k`;
    }

    return value.toFixed(0);
}

export function formatBigDecimal(bigDeci) {
    if (bigDeci == null) {
        return "0.00"
    };

    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(bigDeci);
}