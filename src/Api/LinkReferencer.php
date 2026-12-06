<?php

namespace SilverStripe\LinkField\Api;

use SilverStripe\Admin\Api\RecordWriter;
use SilverStripe\Core\Extension;
use SilverStripe\LinkField\Models\Link;
use SilverStripe\ORM\DataObject;

/**
 * Makes a record the owner of the links that it references, because Link permissions read the polymorphic Owner.
 *
 * @extends Extension<RecordWriter>
 */
class LinkReferencer extends Extension
{
    /**
     * Runs after the record is written, inside the write transaction.
     * AbstractLinkField::saveInto() only sets the owner of a record that is not in the database yet.
     *
     * @param string[] $names The keys that the request wrote
     */
    public function onAfterWriteInTransaction(DataObject $record, array $names): void
    {
        $schema = DataObject::getSchema();
        foreach ($names as $name) {
            $relation = preg_replace('/ID$/', '', $name);
            if ($relation === $name || !is_a((string) $schema->hasOneComponent($record::class, $relation), Link::class, true)) {
                continue;
            }
            $link = Link::get()->byID($record->getField($name));
            if (!$link) {
                continue;
            }
            $link->OwnerID = $record->ID;
            $link->OwnerClass = $record->ClassName;
            $link->OwnerRelation = $relation;
            $link->write();
        }
    }
}
