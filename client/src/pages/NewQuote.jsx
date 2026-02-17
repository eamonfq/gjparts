import { useSearchParams } from 'react-router-dom';
import QuoteForm from '../components/quotes/QuoteForm';

export default function NewQuote() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('product');

  return <QuoteForm initialProductId={productId} />;
}
