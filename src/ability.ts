import { AbilityBuilder, createMongoAbility } from "@casl/ability";

type AbilityInput = {
  role?: string;
  permission?: string;
};

export function defineAbilityFor(ability?: AbilityInput) {
  const { can, build } = new AbilityBuilder(createMongoAbility);

  if (ability?.role === "SUPER_ADMIN") {
    if (ability.permission && ability.permission.length > 0) {
      can(ability.permission, "all");
    }
  }

  if (ability?.role === "GENERAL_MANAGER") {
    if (ability.permission) {
      can(ability.permission, "all");
    }
  }

  if (ability?.role === "EDITOR") {
    can("manage", "article");
  }

  return build();
}
