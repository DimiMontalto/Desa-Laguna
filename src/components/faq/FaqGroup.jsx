import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FaqAnswer from "@/components/faq/FaqAnswer";

export default function FaqGroup({ section, index, startNumber, isEn }) {
  return (
    <section id={section.id} className="scroll-mt-28 border-t border-border pt-10">
      <div className="flex items-baseline gap-4">
        <span className="num text-[11px] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="h3">{isEn ? section.titleEn : section.titleFr}</h2>
      </div>

      <Accordion type="single" collapsible className="mt-3">
        {section.items.map((item, itemIndex) => (
          <AccordionItem key={item.qEn} value={`${section.id}-${itemIndex}`} className="border-border">
            <AccordionTrigger className="gap-5 py-5 text-left text-[14.5px] font-normal leading-snug text-foreground hover:no-underline [&>svg]:shrink-0">
              <span className="flex items-baseline gap-3.5">
                <span className="num text-[10.5px] text-muted-foreground">
                  {String(startNumber + itemIndex).padStart(2, "0")}
                </span>
                <span>{isEn ? item.qEn : item.qFr}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-0">
              <div className="sm:pl-8">
                <FaqAnswer item={item} isEn={isEn} />
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}