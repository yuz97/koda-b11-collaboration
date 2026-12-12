import { formatRupiah } from "../utils/currency.js";
import { historyOrder } from "../data/items.js";

export function addHistory(trx) {
    historyOrder.push(trx);
}

function genRecieptId(order) {

}

// Display History
export default function displayHistory() {
    console.log("\n  ┌───────────────────┐ ");
    console.log("  |   ORDER HISTORY   |");
    console.log("  └───────────────────┘ ");

    if (historyOrder.length === 0) {
        console.log("No order history yet, Please place your order");
        return;
    }

    historyOrder.forEach((order, i) => {
        const totalItems = order.items.reduce(
            (acc, item) => {
                return item.amount + acc;
            },
            0
        );
        const items = order.items
            .map(item => `${item.name} (${item.amount})`)
            .join("\n                   ")
            .concat(`\n                   Total Item${totalItems > 1 ? "s" : ""} (${totalItems})`);

        console.log("\n================================");
        console.log(`Order            : ${i + 1}`);
        console.log(`Order Number     : ${order.orderNo}`);
        console.log(`Customer         : ${order.customer}`);
        console.log(`Time             : ${order.time}`);
        console.log(`Items            : ${items}`);
        console.log(`Tax(10%)         : ${formatRupiah(order.tax)}`);
        console.log(`Total to Pay     : ${formatRupiah(order.total)}`);
        console.log(`Cash             : ${formatRupiah(order.pay)}`)
        console.log(`Change           : ${formatRupiah(order.change)}`);
        console.log("================================");
    });
}