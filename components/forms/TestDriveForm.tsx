export function TestDriveForm() {
  return (
    <form>
      <label htmlFor="test-drive-name">Name</label>
      <input id="test-drive-name" name="name" autoComplete="name" required />
      <label htmlFor="test-drive-email">Email</label>
      <input id="test-drive-email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="test-drive-date">Preferred date</label>
      <input id="test-drive-date" name="date" type="date" required />
      <button type="submit">Request a test drive</button>
    </form>
  );
}
