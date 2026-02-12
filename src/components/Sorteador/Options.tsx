import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldLabel,
  FieldContent,
  FieldTitle,
} from "@/components/ui/field";

interface OptionsProps {
    isOrdenado: boolean;
    setOrdenado: (value: boolean) => void;
}

const Options = ({ isOrdenado, setOrdenado }: OptionsProps) => {
  return (
    <div className="flex justify-center">
      <FieldLabel className="cursor-pointer">
        <Field orientation="horizontal" className="gap-2">
          <Checkbox 
            id="toggle-checkbox-2" 
            name="toggle-checkbox-2" 
            checked={isOrdenado} 
            onCheckedChange={setOrdenado}
            className="data-[state=checked]:bg-[#59247c]"
          />
          <FieldContent>
            <FieldTitle className="text-gray-700 text-sm font-normal">Ordenar números</FieldTitle>
          </FieldContent>
        </Field>
      </FieldLabel>
    </div>
  );
};

export default Options;
