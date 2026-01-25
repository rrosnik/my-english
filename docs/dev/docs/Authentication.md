---
sidebar_position: 2
---

# Authentication

The app supports login with credentials like email, password and also supports [OAuth 2.0](https://oauth.net/2/) logoin like Google, LinkedIn, Github and We can add more.

Open Authentication (OAuth) allows user to login to the system using their account from an `Authentication Provider` ([`Identity Provider`](https://openid.net/developers/how-connect-works/) | `OpenID Provider`) for instance Google, LinkedIn, Github, etc.

- OAuth 2.0: authorization — lets an app access a user’s data without the user sharing their password.
- OpenID (OpenID Connect): authentication — proves who the user is (built on top of OAuth 2.0).

## authentication microservice

it is responsible to register user maintain user subscriptions and for login and logout and also supporting OAuth 2.0 and it acts also as OpenID provider which means by login using this auth all other services are logged in already for instance in admin pannel if user has access to admin pannel so dy default by one login use is logged in to both app and admin pannel.

### Architecture of Authentication service (DDD)

to develop this service Domain Driven Design Pattern was used.

### End Points

#### Sign Up (/signup)

this end point is to signup to the application. by calling this end point user will be registered to the firebase authentication.
