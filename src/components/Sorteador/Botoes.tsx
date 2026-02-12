import { Button } from "@/components/ui/button";

interface BotoesProps {
  onSortear: () => void;
  onReset: () => void;
  primeiroSorteio: boolean;
}

const Botoes = ({ onSortear, onReset, primeiroSorteio }: BotoesProps) => {
  return (
    <div className="flex gap-3 justify-center flex-wrap">
      <Button 
        onClick={onSortear}
        className="bg-[#59247c] hover:bg-[#713b95] text-white px-6 py-2 transition-colors"
      >
        Sortear
      </Button>
      {!primeiroSorteio && <Button 
        onClick={onReset}
        variant="outline"
        className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 transition-colors"
      >
        Resetar
      </Button>}
    </div>
  );
};

export default Botoes;