import { PageIntro } from "@/components/bits";

export const metadata = { title: "Access" };

export default function AccessibilityPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Access"
        title="The margin should be readable"
        lede="Pages use text, tables, and a rose rule. The estimate is written in words, not only in a color."
      />
      <p>
        Navigation is a list of links. The current desk or studio page is marked for assistive technology. Forms have
        visible labels. Errors are written next to the form, not only by a color change.
      </p>
      <p>
        A skip link jumps to the main content. The theme toggle switches between warm paper and charcoal. Both themes
        keep rose as the accent so the brand stays recognizable. Focus outlines use the rose color.
      </p>
      <p>
        The calendar marks a logged start with a filled edge and an estimated window with a dashed edge plus the word
        estimate. Print styles hide the navigation so a start date or a window page can be printed as a sheet.
      </p>
      <p>If a page is hard to use, write to me@imrandev.bd and name the page.</p>
    </div>
  );
}
