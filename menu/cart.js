import { addHistory } from "./history.js";
import { categories } from "./main.js";
import { cartItems } from "../data/items.js";
import verifyUserInput from "../utils/verification.js";
import { menuCategories } from "../data/items.js";
import { formatRupiah } from "../utils/currency.js";

export default async function cart(prompt) {
  console.log("\n─────────── CART ───────────");

  if (cartItems.length === 0) {
    console.log("  ─── CART IS EMPTY ──── \n");
    console.log(" ┌──────────────────────┐");
    console.log(" │         MENU         │");
    console.log(" ├──────────────────────┤");
    console.log(" │  1. Dashboard        │");
    console.log(" │  2. Order            │");
    console.log(" └──────────────────────┘");

    const answer = await prompt("Choose option: ");
    const selection = verifyUserInput.menuOption(answer, 1, 2);

    if (selection === 1) {
      return;
    } else if (selection === 2) {
      await categories(menuCategories, prompt);
      return;
    } else {
      console.log("No option. Enter a valid choice!");
      await cart(prompt);
      return;
    }
  } else {
    let totalItem = 0;
    let totalHarga = 0;
    for (let i = 0; i < cartItems.length; i++) {
      const item = cartItems[i];
      const subTotal = item.menu.price * item.jumlah;
      totalItem = totalItem + item.jumlah;
      totalHarga = totalHarga + subTotal;

      console.log(
        `${i + 1}. ${item.menu.name} ${item.jumlah} x ${formatRupiah(item.menu.price)}`,
      );
    }
    console.log("----------------------");
    console.log(`Total Item : ${totalItem} Pcs`);
    console.log(`Price : ${formatRupiah(totalHarga)}`);
    console.log("----------------------");
  }

  await afterCart(prompt);
}

async function afterCart(prompt) {
  console.log(" ┌──────────────────────┐");
  console.log(" │         MENU         │");
  console.log(" ├──────────────────────┤");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Order again      │");
  console.log(" │  3. Checkout         │");
  console.log(" └──────────────────────┘");

  const answer = await prompt("Pilihan kamu: ");
  const choice = verifyUserInput.menuOption(answer, 1, 3);

  if (choice === 1) {
    return;
  } else if (choice === 2) {
    await categories(menuCategories, prompt);
    return;
  } else if (choice === 3) {
    await checkOut(prompt);
    await cart(prompt);
    return;
  } else {
    console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!");
    await afterCart(prompt);
    return;
  }
}

async function checkOut(prompt) {
  console.log("\n───────── CHECKOUT ─────────");

  const rateTax = 0.1;
  // const subTotalOrder = cartItems.reduce(
  //   (total, item) => total + item.subtotal,
  //   0,
  // );
  // const tax = Math.round(subTotalOrder * rateTax);
  // const grandTotal = subTotalOrder + tax;

  // cartItems.forEach(({ menu, jumlah, subtotal }, index) => {
  //   console.log(
  //     `${index + 1}. ${menu.name} (${jumlah} x ${formatRupiah(menu.price)}) = ${formatRupiah(subtotal)}`,
  //   );
  // });
  // console.log("-------------------------------");
  // console.log(`Total Belanja : ${formatRupiah(subTotalOrder)}`);
  // console.log(`PB1 (10%)     : ${formatRupiah(tax)}`);
  // console.log(`Total Bayar   : ${formatRupiah(grandTotal)}`);
  // console.log("===============================\n");
  let totalItem = 0;
  let totalHarga = 0;
  let tax = 0;
  let grandTotal = 0;
  for (let i = 0; i < cartItems.length; i++) {
    const item = cartItems[i];
    const subTotal = item.menu.price * item.jumlah;
    totalItem = totalItem + item.jumlah;
    totalHarga = totalHarga + subTotal;
    tax = Math.round(subTotal * rateTax);
    grandTotal = totalHarga + tax;

    console.log(
      `${i + 1}. ${item.menu.name} ${item.jumlah} x ${formatRupiah(item.menu.price)} = ${formatRupiah(subTotal)}`,
    );
  }

  console.log("-------------------------------");
  console.log(`Total Belanja : ${formatRupiah(totalHarga)}`);
  console.log(`PB1 (10%)     : ${formatRupiah(tax)}`);
  console.log(`Total Bayar   : ${formatRupiah(grandTotal)}`);
  console.log("===============================\n");

  const confirm = (await prompt("Konfirmasi pembayaran? (y/n): "))
    .trim()
    .toLowerCase();
  if (!verifyUserInput.yesNo(confirm)) {
    console.log("\nPilihan tidak valid. Ketik 'y' atau 'n'.\n");
    await checkOut(prompt);
    return;
  }

  if (confirm === "n") {
    console.log("\nCheckout dibatalkan.\n");
    return;
  }

  let nameCst = "";
  while (!verifyUserInput.nonEmptyText(nameCst)) {
    nameCst = (await prompt("Masukkan nama customer: ")).trim();
    if (!verifyUserInput.nonEmptyText(nameCst)) {
      console.log("\nNama customer tidak boleh kosong!");
    }
  }

  const payInput = await prompt("Masukkan uang pembayaran: ");
  const pay = verifyUserInput.payment(payInput, grandTotal);

  if (pay === false) {
    console.log("\nUang tidak cukup atau input tidak valid!\n");
    await checkOut(prompt);
    return;
  }

  const change = pay - grandTotal;
  const trx = {
    orderNo: Math.floor(100 + Math.random() * 900),
    code: `MCD  ${Date.now().toString().slice(-6)}`,
    time: new Date().toLocaleString("id-ID"),
    customer: nameCst,
    items: cartItems.map(({ menu, jumlah }) => ({
      name: menu.name,
      price: menu.price,
      amount: jumlah,
    })),
    subtotal: totalHarga,
    tax,
    total: grandTotal,
    pay,
    change,
  };

  showReceipt(trx);
  addHistory(trx);
  cartItems.length = 0;
}

function showReceipt(trx) {
  console.log("\n           McDonald's Cibubur");
  console.log("==============================================");
  console.log(`No. Pesanan : #${trx.orderNo}`);
  console.log(`Kode Struk  : ${trx.code}`);
  console.log(`Waktu       : ${trx.time}`);
  console.log(`Pemesan     : ${trx.customer}`);
  console.log("----------------------------------------------");

  trx.items.forEach((item, index) => {
    const totalItem = item.price * item.amount;
    console.log(`${index + 1}. ${item.name}`);
    console.log(
      `   ${item.amount}x @ ${formatRupiah(item.price)} = ${formatRupiah(totalItem)}`,
    );
  });

  console.log("----------------------------------------------");
  console.log(`Total Belanja   : ${formatRupiah(trx.subtotal)}`);
  console.log(`PB1 10%         : ${formatRupiah(trx.tax)}`);
  console.log(`TOTAL BAYAR     : ${formatRupiah(trx.total)}`);
  console.log(`Tunai           : ${formatRupiah(trx.pay)}`);
  console.log(`Kembalian       : ${formatRupiah(trx.change)}`);
  console.log("\n     Terima kasih telah berkunjung ke McDonald's\n");
}
