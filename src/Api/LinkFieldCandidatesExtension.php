<?php

namespace SilverStripe\LinkField\Api;

use SilverStripe\Core\Extension;
use SilverStripe\LinkField\Form\LinkField;
use SilverStripe\LinkField\Models\Link;
use SilverStripe\Model\List\SS_List;

/**
 * The candidates of a LinkField are the links that have no owner yet. The held link is allowed by the caller.
 *
 * @extends Extension<LinkField>
 */
class LinkFieldCandidatesExtension extends Extension
{
    public function getOptionSource(): SS_List
    {
        return Link::get()->filter('OwnerID', 0);
    }
}
