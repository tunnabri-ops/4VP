module Hello where

open import Agda.Builtin.IO
open import Agda.Builtin.String

postulate putStrLn : String -> IO Unit
{-# FOREIGN GHC import qualified Data.Text.IO as T #-}
{-# COMPILE GHC putStrLn = T.putStrLn #-}

main : IO Unit
main = putStrLn "Hello, World!"
