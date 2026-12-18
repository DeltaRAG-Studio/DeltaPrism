[.manifests[].platform | select(.os == "linux") | .architecture] as $available
| (["amd64", "arm64"] - $available) as $missing
| if ($missing | length) == 0 then true
  else error("Missing Linux architectures: " + ($missing | join(", ")))
  end
