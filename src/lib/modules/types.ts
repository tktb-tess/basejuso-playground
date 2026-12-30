type Ok<T> = {
  success: true;
  value: T;
};

const Ok = <T>(value: T): Ok<T> => {
  return { success: true, value };
};

type Err<E = unknown> = {
  success: false;
  error: E;
};

const Err = <E>(error: E): Err<E> => {
  return { success: false, error };
};

type Result<T, E = unknown> = Ok<T> | Err<E>;

export { Ok, Err, type Result };
