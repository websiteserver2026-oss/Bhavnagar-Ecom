import { permanentRedirect } from "next/navigation";

export default function LegacyAboutIratvaRedirect() {
  permanentRedirect("/about");
}
