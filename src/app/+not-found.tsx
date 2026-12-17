import { Redirect } from 'expo-router';

/** A link to a page that does not exist opens the post office. */
export default function NotFound() {
  return <Redirect href="/" />;
}
