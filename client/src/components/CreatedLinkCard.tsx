import type { Link } from "@/types/link";
import { copyToClipboard } from "@/utils/copy";
import { getShortUrl } from "@/utils/shortUrl";

interface CreatedLinkCardProp {
  createdLink: Link;
}

const CreatedLinkCard = ({ createdLink }: CreatedLinkCardProp) => {
  const shortUrl = getShortUrl(createdLink.code);

  return (
    <div className="bg-foreground p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="min-w-0">
        <a
          href={shortUrl}
          target="_blank"
          className="block font-semibold text-text-primary hover:underline break-all"
        >
          {shortUrl}
        </a>
        <p className="text-sm text-text-muted/80 truncate">
          {createdLink.fullLink}
        </p>
      </div>
      <button
        onClick={() => copyToClipboard(shortUrl)}
        className="py-2 px-6 text-sm text-text-muted font-semibold border rounded-md border-border bg-bg-light transition-colors hover:bg-bg-light/80 active:bg-bg-light/40 cursor-pointer self-end sm:self-auto"
      >
        Copy
      </button>
    </div>
  );
};

export default CreatedLinkCard;
