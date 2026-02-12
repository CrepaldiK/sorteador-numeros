import { Card, CardContent } from "@/components/ui/card";

interface ResultadoProps {
  numerosSorteados: number[] | string;
}

const Resultado = ({
  numerosSorteados
}: ResultadoProps) => {
  return (
    <Card className="border border-gray-100 bg-gray-50">
      <CardContent className="pt-6">
        {typeof numerosSorteados === 'string' ? (
          <p className="text-red-600 text-sm">{numerosSorteados}</p>
        ) : numerosSorteados.length === 0 ? (
          <p className="text-gray-500 text-sm">Clique em Sortear para começar</p>
        ) : (
          <div className="space-y-2">
            <p className="text-gray-500 text-xs uppercase tracking-wide">Números sorteados</p>
            <p className="text-3xl font-light text-[#59247c]">
              {numerosSorteados.join(", ")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Resultado;