let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

const form = document.getElementById("medicineForm");
const nameInput = document.getElementById("medicineName");
const priceInput = document.getElementById("medicinePrice");
const quantityInput = document.getElementById("medicineQuantity");
const expiryInput = document.getElementById("medicineExpiry");
const medicineList = document.getElementById("medicineList");

function displayMedicines() {
    medicineList.innerHTML = "";

    medicines.forEach(function(medicine, index) {
        const card = document.createElement("div");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = medicine.name;

        const price = document.createElement("p");
        price.textContent = "السعر: " + medicine.price;

        const quantity = document.createElement("p");
        quantity.textContent = "الكمية: " + medicine.quantity;

        const expiry = document.createElement("p");
        expiry.textContent = "تاريخ الصلاحية: " + medicine.expiry;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف";

        deleteButton.addEventListener("click", function() {
            medicines.splice(index, 1);
            localStorage.setItem("medicines", JSON.stringify(medicines));
            displayMedicines();
        });

        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(quantity);
        card.appendChild(expiry);
        card.appendChild(deleteButton);

        medicineList.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const medicine = {
        name: nameInput.value,
        price: priceInput.value,
        quantity: quantityInput.value,
        expiry: expiryInput.value
    };

    medicines.push(medicine);

    localStorage.setItem("medicines", JSON.stringify(medicines));

    form.reset();
    displayMedicines();

    alert("تمت إضافة الدواء بنجاح");
});

displayMedicines();