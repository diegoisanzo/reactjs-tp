const formateadorDePesos = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS'
});

export const formatearMonto = (monto) => {
    if (monto == null || (typeof monto === 'string' && monto.trim() === '')) {
        return formateadorDePesos.format(0);
    }
    const numero = Number(monto);
    if (!Number.isFinite(numero)) {
        return formateadorDePesos.format(0);
    }
    return formateadorDePesos.format(numero);
};
