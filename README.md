# 👋 Hello World in 100 Languages

The same first program, in every programming language. Pick a language, see how it says hello, copy the code, run it.

**Progress: 45 / 100 languages** — new languages are added a few at a time.

🌐 **Gallery:** open `index.html` (works on GitHub Pages or any local server) — search a language, view its code, copy it.

## Languages so far

| # | Language | File | Run |
|---|---|---|---|
| 1 | Python | `languages/python/hello.py` | `python3 languages/python/hello.py` |
| 2 | JavaScript | `languages/javascript/hello.js` | `node languages/javascript/hello.js` |
| 3 | TypeScript | `languages/typescript/hello.ts` | `npx tsx languages/typescript/hello.ts` |
| 4 | Java | `languages/java/HelloWorld.java` | `javac languages/java/HelloWorld.java && java -cp languages/java HelloWorld` |
| 5 | C | `languages/c/hello.c` | `gcc languages/c/hello.c -o hello && ./hello` |
| 6 | C++ | `languages/cpp/hello.cpp` | `g++ languages/cpp/hello.cpp -o hello && ./hello` |
| 7 | C# | `languages/csharp/hello.cs` | `dotnet script languages/csharp/hello.cs` |
| 8 | Go | `languages/go/hello.go` | `go run languages/go/hello.go` |
| 9 | Rust | `languages/rust/hello.rs` | `rustc languages/rust/hello.rs -o hello && ./hello` |
| 10 | Ruby | `languages/ruby/hello.rb` | `ruby languages/ruby/hello.rb` |
| 11 | PHP | `languages/php/hello.php` | `php languages/php/hello.php` |
| 12 | Swift | `languages/swift/hello.swift` | `swift languages/swift/hello.swift` |
| 13 | Kotlin | `languages/kotlin/hello.kt` | `kotlinc languages/kotlin/hello.kt -include-runtime -d hello.jar && java -jar hello.jar` |
| 14 | Dart | `languages/dart/hello.dart` | `dart languages/dart/hello.dart` |
| 15 | R | `languages/r/hello.R` | `Rscript languages/r/hello.R` |
| 16 | Julia | `languages/julia/hello.jl` | `julia languages/julia/hello.jl` |
| 17 | Haskell | `languages/haskell/hello.hs` | `runhaskell languages/haskell/hello.hs` |
| 18 | Scala | `languages/scala/hello.scala` | `scala languages/scala/hello.scala` |
| 19 | Lua | `languages/lua/hello.lua` | `lua languages/lua/hello.lua` |
| 20 | Perl | `languages/perl/hello.pl` | `perl languages/perl/hello.pl` |
| 21 | Bash | `languages/bash/hello.sh` | `bash languages/bash/hello.sh` |
| 22 | PowerShell | `languages/powershell/hello.ps1` | `pwsh languages/powershell/hello.ps1` |
| 23 | Elixir | `languages/elixir/hello.exs` | `elixir languages/elixir/hello.exs` |
| 24 | Zig | `languages/zig/hello.zig` | `zig run languages/zig/hello.zig` |
| 25 | Nim | `languages/nim/hello.nim` | `nim c -r languages/nim/hello.nim` |
| 26 | Clojure | `languages/clojure/hello.clj` | `clojure languages/clojure/hello.clj` |
| 27 | Erlang | `languages/erlang/hello.erl` | `erlc languages/erlang/hello.erl && erl -noshell -pa languages/erlang -s hello start -s init stop` |
| 28 | F# | `languages/fsharp/hello.fsx` | `dotnet fsi languages/fsharp/hello.fsx` |
| 29 | Groovy | `languages/groovy/hello.groovy` | `groovy languages/groovy/hello.groovy` |
| 30 | OCaml | `languages/ocaml/hello.ml` | `ocaml languages/ocaml/hello.ml` |
| 31 | Assembly | `languages/assembly/hello.asm` | `nasm -f elf64 languages/assembly/hello.asm && ld languages/assembly/hello.o -o hello && ./hello` |
| 32 | COBOL | `languages/cobol/hello.cob` | `cobc -x -free languages/cobol/hello.cob -o hello && ./hello` |
| 33 | Crystal | `languages/crystal/hello.cr` | `crystal languages/crystal/hello.cr` |
| 34 | D | `languages/d/hello.d` | `dmd -run languages/d/hello.d` |
| 35 | Fortran | `languages/fortran/hello.f90` | `gfortran languages/fortran/hello.f90 -o hello && ./hello` |

| 36 | Objective-C | `languages/objective-c/hello.m` | `clang languages/objective-c/hello.m -framework Foundation -o hello && ./hello` |
| 37 | Ada | `languages/ada/hello.adb` | `gnatmake languages/ada/hello.adb -o hello && ./hello` |
| 38 | Pascal | `languages/pascal/hello.pas` | `fpc languages/pascal/hello.pas -ohello && ./hello` |
| 39 | Common Lisp | `languages/common-lisp/hello.lisp` | `sbcl --script languages/common-lisp/hello.lisp` |
| 40 | Scheme | `languages/scheme/hello.scm` | `guile languages/scheme/hello.scm` |
| 41 | Prolog | `languages/prolog/hello.pl` | `swipl -q languages/prolog/hello.pl` |
| 42 | MATLAB | `languages/matlab/hello.m` | `matlab -batch "run('languages/matlab/hello.m')"` |
| 43 | Vala | `languages/vala/hello.vala` | `valac languages/vala/hello.vala -o hello && ./hello` |
| 44 | Haxe | `languages/haxe/Hello.hx` | `haxe --main Hello --interp -cp languages/haxe` |
| 45 | Tcl | `languages/tcl/hello.tcl` | `tclsh languages/tcl/hello.tcl` |

## Add a language

1. Create `languages/<name>/hello.<ext>` with a working Hello World that prints exactly `Hello, World!`.
2. Add one line to `languages.json` (name, folder, file, run command).
3. Run `npm test` — it checks the file exists, prints `Hello, World!`, and stays small.

## Test

```bash
npm test   # checks every language in languages.json (no runtimes needed)
```

## License

MIT — see [LICENSE](LICENSE).
