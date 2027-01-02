import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { services } from "../services";

type ServiceSelectProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ServiceSelect({ value, onChange }: ServiceSelectProps) {
  return (
    <div className="service-field">
      <label id="service-label" htmlFor="service-select">Service <small>Optional</small></label>
      <Select.Root name="service" value={value} onValueChange={next => onChange(next === "__general__" ? "" : next)}>
        <Select.Trigger id="service-select" className="service-select-trigger" aria-labelledby="service-label">
          <Select.Value placeholder="Select a service" />
          <Select.Icon className="service-select-chevron"><ChevronDown size={19} aria-hidden="true" /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="service-select-menu" position="popper" align="start" sideOffset={7} collisionPadding={12}>
            <Select.ScrollUpButton className="service-select-scroll"><ChevronUp size={17} aria-hidden="true" /></Select.ScrollUpButton>
            <Select.Viewport className="service-select-viewport">
              {[{ title: "No specific service", id: "__general__" }, ...services].map(item => (
                <Select.Item className="service-select-option" key={item.id} value={item.id === "__general__" ? item.id : item.title}>
                  <Select.ItemText>{item.title}</Select.ItemText>
                  <Select.ItemIndicator className="service-select-check"><Check size={17} aria-hidden="true" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.ScrollDownButton className="service-select-scroll"><ChevronDown size={17} aria-hidden="true" /></Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
