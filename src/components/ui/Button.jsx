import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Button({ children, href = '/', light = false }) {
  return <Link className={`button${light ? ' button-light' : ''}`} to={href}>{children}<ArrowUpRight size={17}/></Link>;
}
