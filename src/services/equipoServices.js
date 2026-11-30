import { leerColeccion } from './FirestoreServiceUtils';

const COLECCION_EQUIPO = 'Equipo';

export const readEquipo = () => leerColeccion(COLECCION_EQUIPO);
