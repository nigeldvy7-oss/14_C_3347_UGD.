class CreditCardPayment {
    constructor(amount) {
        this.method = "Credit Card";
        this.amount = amount;
        this.fee = Math.round(amount * 0.02);
    }
}

class EWalletPayment {
    constructor(amount) {
        this.method = "E-Wallet";
        this.amount = amount;
        this.fee = 1500;
    }
}

class PaymentFactory {
    static createPayment(type, amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Invalid amount!");
        }

        if (amount > 5000000) {
            throw new Error("Amount exceeds limit!");
        }

        const paymentType = String(type).toLowerCase();

        if (paymentType === "card") {
            return new CreditCardPayment(amount);
        }

        if (paymentType === "ewallet") {
            return new EWalletPayment(amount);
        }

        throw new Error("Unknown payment type!");
    }
}

class PaymentGateway {
    constructor() {
        if (PaymentGateway.instance) {
            return PaymentGateway.instance;
        }

        this.transactions = [];
        this.transactionCounter = 0;

        PaymentGateway.instance = this;
    }

    process(payment) {
        this.transactionCounter++;

        const id = `TRX-${String(this.transactionCounter).padStart(3, "0")}`;
        const total = payment.amount + payment.fee;

        this.transactions.push({
            id: id,
            method: payment.method,
            amount: payment.amount,
            fee: payment.fee,
            total: total
        });

        console.log(
            `${id} | ${payment.method} | Rp${payment.amount} + fee Rp${payment.fee} = Rp${total}`
        );
    }

    report() {
        const totalFee = this.transactions.reduce(
            (total, transaction) => total + transaction.fee,
            0
        );

        console.log(`Jumlah transaksi: ${this.transactions.length}`);
        console.log(`Pendapatan fee: Rp${totalFee}`);
    }
}

// Program Utama
const g1 = new PaymentGateway();
const g2 = new PaymentGateway();

console.log("Gateway sama:", g1 === g2);

g1.process(PaymentFactory.createPayment("card", 150000));
g2.process(PaymentFactory.createPayment("ewallet", 50000));
g1.process(PaymentFactory.createPayment("card", 200000));

try {
    PaymentFactory.createPayment("cash", 1000);
} catch (error) {
    console.log("Error:", error.message);
}

try {
    PaymentFactory.createPayment("ewallet", -500);
} catch (error) {
    console.log("Error:", error.message);
}

try {
    PaymentFactory.createPayment("card", 9000000);
} catch (error) {
    console.log("Error:", error.message);
}

g2.report();
