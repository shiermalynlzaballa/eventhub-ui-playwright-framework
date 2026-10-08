Feature: Event management

  @regression
  Scenario: Create a new event
    Given the administrator is logged in
    And the administrator is on the event management page
    When the administrator creates a new event
    Then the new event should be displayed