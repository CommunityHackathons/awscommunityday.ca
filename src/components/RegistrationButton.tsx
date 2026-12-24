import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

/** Past event (November 22, 2026); kept for the archive links. */
export const LEADERSHIP_DAY_URL = "https://www.eventbrite.ca/e/aws-leadership-community-day-tickets-2003704713737?aff=oddtdtcreator&keep_tld=true";

/** The next event: AWS North America Women's Summit 2027, Eastern Canada Flagship Edition. */
export const WOMENS_SUMMIT_URL = "https://www.eventbrite.com/e/aws-north-america-womens-summit-2027-eastern-canada-flagship-edition-tickets-2005629811757?aff=oddtdtcreator&keep_tld=true";

/** "Become a sponsor": the organizer's Eventbrite page (its Contact button reaches the organizers).
 *  Replace with a dedicated sponsorship form or deck when one exists. */
export const WOMENS_SUMMIT_SPONSOR_URL = "https://www.eventbrite.ca/o/devops-ai-community-of-practice-120815563131";

type RegistrationButtonProps = {
  className?: string;
  compact?: boolean;
  size?: "default" | "sm" | "lg" | "icon";
};

const RegistrationButton = ({ className, compact = false, size = "lg" }: RegistrationButtonProps) => (
  <Button asChild size={size} className={cn("registration-button bg-gradient-primary hover:opacity-95", compact && "registration-button-compact", className)}>
    <a href={WOMENS_SUMMIT_URL} target="_blank" rel="noopener noreferrer" aria-label="Register for the AWS Women's Summit, March 6, 2027">
      {compact ? (
        <span>Register</span>
      ) : (
        <span className="events-cta-roll-viewport" aria-hidden="true">
          <span className="events-cta-roll-track">
            <span>Register for the Summit</span>
            <span>Mar 6 · Ottawa</span>
            <span>Registration open</span>
            <span>Register for the Summit</span>
          </span>
        </span>
      )}
      <ArrowRight className="ml-2 h-5 w-5 shrink-0" />
    </a>
  </Button>
);

export default RegistrationButton;
