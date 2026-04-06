/// <reference types="cypress" />

Cypress.Commands.add('getByData', (selector: string) => {
  return cy.get(`[data-test="${selector}"]`)
})

declare global {
  namespace Cypress {
    interface Chainable {
      getByData(selector: string): Chainable<JQuery<HTMLElement>>
    }
  }
}

export {}