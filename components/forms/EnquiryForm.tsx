export function EnquiryForm() {
  return (
    <form>
      <label htmlFor="enquiry-name">Name</label>
      <input id="enquiry-name" name="name" autoComplete="name" required />
      <label htmlFor="enquiry-email">Email</label>
      <input id="enquiry-email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="enquiry-message">Message</label>
      <textarea id="enquiry-message" name="message" required />
      <button type="submit">Send enquiry</button>
    </form>
  );
}
