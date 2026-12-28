import { CalendarIntroSection } from "./CalendarIntroSection";
import { AvailabilityCalendarSection } from "./AvailabilityCalendarSection";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";

export function CalendarioPage() {
  return (
    <AppSection>
      <AppContainer>
        <CalendarIntroSection />
        <AvailabilityCalendarSection />
      </AppContainer>
    </AppSection>
  );
}
