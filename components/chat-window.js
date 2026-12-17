import auth from "../models/auth.js"

const url = `${auth.api_url}/chat/completions`

export default class ChatWindow extends HTMLElement {
  constructor() {
    super()
    // Hela konversationen sparas här så att chatten minns vad som sagts
    this.messages = [
      {
        role: "system",
        content: "Du är kundtjänst i musikbutiken Kaspers Vinylbazaar. Svara kort och vänligt på svenska, och hjälp kunder med frågor om album, leverans och beställningar. Om du inte vet svaret, säg det.",
      },
    ]
  }

  connectedCallback() {
    this.innerHTML = `
    <h2>ChatBot Deluxe</h2>
      <div class="chat-messages"></div>
      <form class="chat-form">
        <input type="text" class="input new-message" name="message" autocomplete="off">
        <button type="submit" class="button">Skicka</button>
      </form>
    `

    this.chatMessages = this.querySelector(".chat-messages")
    this.addMessage(
      "Hej och välkommen till Kaspers Vinylbazaar! Vad kan jag stå till tjänst med idag? :)",
      "bot-message"
    )

    this.querySelector(".chat-form").addEventListener("submit", (event) => {
      event.preventDefault()
      const input = event.target.elements.message
      const message = input.value.trim()

      if (!message) {
        return
      }

      this.sendMessage(message)
      input.value = ""
    })
  }

  addMessage(text, className) {
    const paragraph = document.createElement("p")

    paragraph.className = className
    paragraph.textContent = text
    this.chatMessages.appendChild(paragraph)
    // Scrolla ner till det senaste meddelandet
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight
  }

  setWaiting(waiting) {
    const input = this.querySelector(".new-message")

    // Ett svar kan ta en stund, då ska vi inte kunna skicka nästa meddelande
    input.disabled = waiting
    this.querySelector(".chat-form button").disabled = waiting

    if (waiting) {
      this.addMessage("Skriver...", "loading-message")
    } else {
      this.querySelector(".loading-message").remove()
      input.focus()
    }
  }

  showError(text) {
    // Meddelandet som inte kom fram ska inte skickas med nästa gång
    this.messages.pop()
    this.addMessage(text, "error-message")
  }

  async sendMessage(message) {
    this.addMessage(message, "user-message")
    this.messages.push({ role: "user", content: message })
    this.setWaiting(true)

    try {
      const response = await fetch(url, {
        body: JSON.stringify({ api_key: auth.api_key, messages: this.messages }),
        headers: {
          "content-type": "application/json",
        },
        method: "POST",
      })

      if (!response.ok) {
        this.showError(this.errorText(response.status))
        return
      }

      const result = await response.json()
      const answer = result.choices[0].message.content

      if (!answer) {
        this.showError("Svaret blev tomt, ställ frågan på ett annat sätt eller kortare.")
        return
      }

      this.messages.push({ role: "assistant", content: answer })
      this.addMessage(answer, "bot-message")
    } catch (error) {
      console.error(error)
      this.showError("Kunde inte nå chatten, kontrollera din uppkoppling och försök igen.")
    } finally {
      this.setWaiting(false)
    }
  }

  errorText(status) {
    if (status === 400) {
      return "Meddelandet kunde inte skickas (400). Det kan vara för långt eller blockerat av filtret, skriv om det och försök igen."
    }

    if (status === 401) {
      return "Nyckeln godkändes inte (401). Kontrollera api_key i models/auth.js."
    }

    if (status === 429) {
      return "För många anrop eller dagens gräns är nådd (429). Vänta en stund och försök igen."
    }

    if (status === 503) {
      return "Chatten är tillfälligt avstängd (503). Försök igen senare."
    }

    return `Något gick fel (status ${status}).`
  }
}