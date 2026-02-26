# Experiment 6.1: Handling Forms Using Controlled Components in React

## Aim
To create and handle a form in a React application using controlled components and display user input using an alert.

## Software Requirements
- Node.js
- React
- VS Code
- Web Browser

## Description
This project demonstrates the use of controlled components in React. The form collects user details such as First Name, Last Name, Date of Birth, Gender, Address, State, and Skills. The form data is managed using React's `useState` hook.

## Features
- Controlled form inputs using useState
- Textbox, textarea, dropdown, radio buttons, and checkboxes
- Date-time input with future date restriction
- Automatic age calculation from DOB
- Cancel button to reset form
- Submit button to display entered details in alert
- Responsive and centered UI with modern CSS

<img width="1003" height="991" alt="Screenshot 2026-02-26 140539" src="https://github.com/user-attachments/assets/b0f852a7-5150-41f2-8c16-7ce135057e7b" />
<img width="1092" height="981" alt="Screenshot 2026-02-26 140612" src="https://github.com/user-attachments/assets/74cf39a4-a37a-4b51-b70e-ea7668e31741" />
<img width="855" height="773" alt="Screenshot 2026-02-26 140620" src="https://github.com/user-attachments/assets/5a5f11f4-df36-4af3-b2c0-b5efeb68b4a4" />
<img width="727" height="444" alt="Screenshot 2026-02-26 140628" src="https://github.com/user-attachments/assets/586c8af6-aa1d-420a-a58a-15528ef7e89f" />


## How to Run
``1. Install dependencies:
npm install
2. Start the application:
npm start
3. Open browser:
http://localhost:3000 ``

## Output
The form accepts user input and displays all entered details along with calculated age in an alert box upon submission.

## Result
Successfully created and handled a form using controlled components in React.


# Experiment 2: Client-Side Form Validation

## Aim
To validate email and password fields on the client side before form submission using React.

## Software Requirements
- Node.js
- React
- VS Code
- Web Browser

## Description
This project implements client-side validation using controlled components in React. The form includes Email and Password fields, and validation is performed before allowing submission.

## Validation Rules

### Email Validation
- Must contain '@'
- Must contain a valid domain such as:
  - .com
  - .in
  - or any valid country code

### Password Validation
Password must:
- Start with a capital letter
- Contain at least one number
- Contain at least one special character
- Be at least 5 characters long

## Features
- Real-time client-side validation
- Error messages for invalid inputs
- Controlled components using useState
- Prevents submission if validation fails
- Clean and centered user interface
  
<img width="572" height="746" alt="Screenshot 2026-02-25 101209" src="https://github.com/user-attachments/assets/63ae6c58-c1ba-47ac-a2a5-416d3139cdeb" />
<img width="715" height="778" alt="Screenshot 2026-02-25 100841" src="https://github.com/user-attachments/assets/3cdc7af7-a99e-4c3f-932a-eb5b19f960b2" />

## How to Run
``1. Install dependencies:
npm install
2. Start the application:
npm start
3. Open in browser:
http://localhost:3000 ``

## Output
The form validates Email and Password according to defined rules and allows submission only if inputs are valid.

## Result
Successfully implemented client-side validation for Email and Password using React.



