const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });

export const formatBRL = (v: number) => brl.format(v).replace(/ /g, ' ');
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
