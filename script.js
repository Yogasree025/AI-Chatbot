function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.toLowerCase();

    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML +=
        "<div class='user-message'><b>You:</b> " +
        message +
        "</div>";

    let response = "Sorry, I don't understand.";

    if (message.includes("hi") || message.includes("hello")) {
        response = "Hello! How can I help you?";
    }
    else if (message.includes("name")) {
        response = "I am AI Chatbot.";
    }
    else if (message.includes("contact")) {
        response = "Contact us at 9876543210.";
    }
    else if (message.includes("service")) {
        response = "We provide cloud computing services.";
    }
    else if (message.includes("thank")) {
        response = "You're welcome! 😊";
    }
    else if (message.includes("help")) {
        response = "I can help with services, contact details, and general information.";
    }
    else if (message.includes("time")) {
        response = "Current Time: " + new Date().toLocaleTimeString();
    }
    else if (message.includes("date")) {
        response = "Today's Date: " + new Date().toLocaleDateString();
    }
    else if (message.includes("how are you")) {
        response = "I am doing great! Thanks for asking.";
    }
    else if (message.includes("course")) {
        response = "We offer Cloud Computing, Java, Python, and Web Development courses.";
    }
    else if (message.includes("bye")) {
        response = "Goodbye! Have a nice day.";
    }

    chatbox.innerHTML +=
        "<div class='bot-message'><b>Bot:</b> " +
        response +
        "</div>";

    input.value = "";

    chatbox.scrollTop = chatbox.scrollHeight;
}