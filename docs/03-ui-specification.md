SecureKey — UI Specification

Project: SecureKey — Secure Password Generator
Document: User Interface Specification
Version: 1.0.0
Status: Approved

1. Overview

SecureKey is a single-screen password-generation application.

The interface must allow users to configure password length and character categories, generate a password, view the result and copy it.

The design must follow the approved SecureKey gradient and glassmorphism direction.

2. Layout and Composition

The entire application should be centered horizontally and vertically within the viewport.

The page consists of:

SecureKey wordmark.
Main generator container.
Main heading and motto.
Password output panel.
Password configuration controls.
Generate Password button.
Copy Password button.

The main container should have a maximum width of 420px and comfortable internal spacing.

The layout must adapt to mobile, tablet and desktop screens.

The mobile layout should prioritize fitting all essential features within the viewport without unnecessary scrolling. On exceptionally short screens, usability takes priority over forcing a fixed-height layout.

3. Screen Hierarchy
3.1 SecureKey Wordmark

Position:

Above the main generator container.
Horizontally centered.

Content:

SecureKey

Styling:

Deep navy text.
Bold typography.
Approximately 30px font size.
No decorative logo artwork.
3.2 Main Heading and Motto

Heading:

Password Generator

Motto:

Strong passwords. Simple security.

Both elements should be centered.

The heading should establish the primary content hierarchy without consuming excessive vertical space.

3.3 Password Output Panel

This is the most visually important component.

It must contain:

A small output label.
The generated password.
An inline copy action.
The character count.

The output panel should use a more opaque light background than the main glass container.

The generated password should:

Be prominent.
Use a monospace font.
Remain selectable.
Wrap or adapt safely on smaller screens without becoming difficult to read.

The inline copy action must have an accessible name.

Strength indicator: Excluded from version 1.0. It is reserved for a future version.

3.4 Password Length Control

Provide a range slider.

Configuration:

Property	Value
Minimum	8
Maximum	64
Default	16
Step	1

Display the currently selected length beside the slider.

3.5 Character Set Controls

Display four independently selectable checkboxes in two columns where screen width permits.

Control	Default
Uppercase letters	Checked
Lowercase letters	Checked
Numbers	Checked
Symbols	Checked

Each checkbox must have a meaningful label.

3.6 Exclude Ambiguous Characters

Provide an additional checkbox:

Exclude ambiguous characters

Default: Unchecked.


When enabled, the following characters must be excluded:

- 0
- O
- 1
- l
- I

3.7 Generate Password Button

This is the primary action.

Text:

Generate Password

Styling:

Full width.
Deep navy background (#102B48).
White text.
Comfortable height.
Rounded corners.
Subtle hover and active states.
Visible keyboard focus state.
3.8 Copy Password Button

This is the secondary action.

Text:

Copy Password

Styling:

Full width.
Translucent white background.
Deep navy text.
Deep navy border.
Rounded corners.

It must copy the currently displayed password when activated.

3.9 Reset Defaults

Provide a reset control that restores:

Length: 16.
All four character categories enabled.
Exclude ambiguous disabled.

Resetting must not persist any password or preference.

Placement:

Within the password configuration section.

Visual treatment:

Discreet text-style control.
Deep navy text.
Clear hover and keyboard focus states.
Must not compete visually with the primary Generate Password button.


3.10 Copy Confirmation

After successful copying:

Display the message Copied.
Keep the confirmation visible for approximately two seconds.
Make the confirmation accessible to screen readers.

Do not report success if clipboard access fails.

4. Design Tokens
Brand colours
Token	Value
Background white	#FFFFFF
Background green	#90EE90
Background dark blue	#00008B
Deep navy	#102B48
Primary text	#172B45
Secondary text	#64748B
Background gradient
css
background: linear-gradient(
  135deg,
  #ffffff 0%,
  #90ee90 45%,
  #00008b 100%
);

Main generator container
css
.generator {
  width: 100%;
  max-width: 420px;
  padding: 24px;

  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 20px;

  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
}

Password output
css
.password-output {
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  padding: 22px 16px;
}

Primary button
css
.generate-btn {
  width: 100%;
  background: #102b48;
  color: white;
  padding: 15px;
  border: none;
  border-radius: 10px;
  font-weight: 700;
}

Secondary button
css
.copy-btn {
  width: 100%;
  background: rgba(255, 255, 255, 0.65);
  color: #102b48;
  padding: 15px;
  border: 1px solid #102b48;
  border-radius: 10px;
  font-weight: 700;
}


These are approved initial styling references. Additional CSS may be introduced to support responsive behaviour, accessibility and interaction states without changing the visual identity.


### Symbol character set

The approved symbol set for SecureKey v1.0 is:

!@#$%^&*()-_=+[]{};:,.?

The implementation must use this exact set, subject to ambiguous-character exclusion.


5. Interaction Requirements
User action	Expected behaviour
Change slider	Update displayed length
Toggle character category	Update selected generation options
Enable ambiguous exclusion	Exclude specified characters
Generate password	Create and display a new password
Inline copy	Copy current password
Secondary copy	Copy current password
Reset defaults	Restore initial settings

If no character categories are selected, password generation must be prevented and an understandable error must be displayed.

6. Responsive Behaviour
Mobile
Single-column layout.
Centered wordmark.
Full-width generator container within safe page padding.
Two-column character controls where space allows.
Accessible touch targets.
No horizontal overflow.
Essential controls remain usable on short screens.
Tablet and Desktop
Maintain the centered composition.
Preserve the maximum container width of 420px.
Keep the same visual hierarchy.
Maintain sufficient whitespace around the generator.
7. Accessibility Requirements
Semantic HTML5.
Correct heading hierarchy.
Associated labels for all inputs.
Keyboard-operable controls.
Visible focus indicators.
Appropriate accessible names for copy buttons.
Screen-reader-readable password output.
Accessible copy confirmation.
Sufficient contrast.
Reduced-motion support where animations are introduced.
8. Security and Privacy Constraints

The visual implementation must not introduce functionality that compromises the product's security requirements.

Specifically:

No password history.
No automatic copying.
No localStorage or sessionStorage password persistence.
No external analytics.
No external scripts or fonts.
No backend communication.
No network requests triggered by password generation.
9. Out-of-Scope UI Elements

The following elements must not appear in version 1.0:

Navigation menus.
User accounts.
Password history.
Password management dashboards.
Multiple-password output lists.
Custom character exclusion interfaces.
Strength indicator.
Decorative security illustrations.
Unnecessary tutorials or promotional sections.
10. Definition of UI Completion
Original brand gradient preserved.
Glassmorphism container implemented.
SecureKey wordmark centered.
Main heading and motto present.
Password output visually prominent.
Inline copy action present.
Character count displayed.
Password length slider functional.
Four character-set controls present.
Ambiguous-character checkbox present.
Generate button present.
Secondary copy button present.
Reset control present.
Responsive layout implemented.
Keyboard accessibility verified.
Text and controls remain readable.

UI specification status: Approved
Design owner: SecureKey Project
Version: 1.0.0