let sendOrder = document.getElementById("sendOrder");

sendOrder.addEventListener("click", function() {

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("phone").value;
    let quantity = document.getElementById("quantity").value;
    let address = document.getElementById("address").value;

    if (name == "" || phone == "" || quantity == "" || address == "") {

        alert("Please fill in all the fields.");

    } else {

        let message = "Hello Peanut Crush! I want to place an order.\n\n" +
                      "Name: " + name + "\n" +
                      "Phone: " + phone + "\n" +
                      "Quantity: " + quantity + "\n" +
                      "Delivery Address: " + address;

        let whatsappNumber = "2349028449762";

        let whatsappLink = "https://wa.me/" + whatsappNumber +
                           "?text=" + encodeURIComponent(message);

        document.getElementById("confirmation").innerHTML =
            "Thank you, " + name + "! Your order details are ready to send on WhatsApp.";

        window.open(whatsappLink, "_blank");

    }

});