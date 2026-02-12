import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";

interface InputsProps {
  min: number;
  max: number;
  quantidade: number;
  setMin: (value: number) => void;
  setMax: (value: number) => void;
  setQuantidade: (value: number) => void;
}

const Inputs = ({min, max, quantidade, setMin, setMax, setQuantidade}: InputsProps) => {
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <Field>
    <FieldLabel className="text-gray-700 text-sm">Número Mínimo</FieldLabel>
    <Input 
      type="number"
      value={min} 
      onChange={(e) => setMin(Number(e.target.value))} 
      className="border border-gray-200 focus:border-[#8a51ad] focus:ring-1 focus:ring-[#8a51ad]"
    />
  </Field>
  <Field>
    <FieldLabel className="text-gray-700 text-sm">Número Máximo</FieldLabel>
    <Input 
      type="number"
      value={max} 
      onChange={(e) => setMax(Number(e.target.value))} 
      className="border border-gray-200 focus:border-[#8a51ad] focus:ring-1 focus:ring-[#8a51ad]"
    />
  </Field>
  <Field>
    <FieldLabel className="text-gray-700 text-sm">Quantidade</FieldLabel>
    <Input 
      type="number"
      value={quantidade} 
      onChange={(e) => setQuantidade(Number(e.target.value))} 
      className="border border-gray-200 focus:border-[#8a51ad] focus:ring-1 focus:ring-[#8a51ad]"
    />
  </Field>
</div>
)
}

export default Inputs;
