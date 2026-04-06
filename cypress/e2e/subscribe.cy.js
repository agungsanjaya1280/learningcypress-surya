describe("Newsletter Subscribe Form", () => {
    beforeEach(() => {
        cy.visit("http://localhost:3000")
    })
    it("allows user to subscribe to the email list", () => {
        cy.getByData("email-input").type("wemos46526@azucore.com")
        cy.getByData("submit-button").click()
        cy.getByData("success-message").should("exist").contains("wemos46526@azucore.com")
    })
        it("allows block user from invalid email submit subscribe", () => {
        cy.getByData("email-input").type("wemos46526")
        cy.getByData("submit-button").click()
        cy.getByData("success-message").should("not.exist")
    })
    it("should prevent subscribing with an already registered email", () => {
  cy.getByData("email-input").type("john@example.com")
  cy.getByData("submit-button").click()

  // Assert error message is shown
  cy.getByData("server-error-message")
    .should("exist")
    .and("be.visible")
    .and("contain", "already")
})
})
