// Copyright 2018-2026 the Deno authors. MIT license.

// deno-lint-ignore-file no-console

const libName = Deno.build.os === "windows"
  ? "kernel32.dll"
  : Deno.build.os === "darwin"
  ? "libSystem.B.dylib"
  : "libc.so.6";

const lib = Deno.dlopen(libName, {});
console.log("opened", libName);
lib.close();
