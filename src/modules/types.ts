interface Ok<T> {
  success: true;
  value: T;
}

const Ok = <T>(value: T): Ok<T> => {
  return { success: true, value };
};

interface Err<E = unknown> {
  success: false;
  error: E;
}

const Err = <E>(error: E): Err<E> => {
  return { success: false, error };
};

export type Result<T, E = unknown> = Ok<T> | Err<E>;
export { Ok, Err };
