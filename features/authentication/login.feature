Feature: User authentication

  @smoke
  Scenario: Login with valid credentials
    Given the user is on the EventHub login page
    When the user logs in with valid administrator credentials
    Then the user should be redirected to the home page